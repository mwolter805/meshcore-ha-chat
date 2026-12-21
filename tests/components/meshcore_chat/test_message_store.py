"""Unit tests for ``custom_components.meshcore_chat.message_store``.

Covers the
behavioral guarantees of the MessageStore class plus the module-level
``_backfill_messages`` migration helper:

1. ``_backfill_messages`` performs three in-place migrations on stored
   records (rx_log enrichment, stuck-pending promotion, DM
   ``rx_log_data`` synth) and is idempotent across re-runs.
2. ``store_message`` appends, dedupes by id, and FIFO-trims at the
   per-conversation cap.
3. ``update_message_delivery`` and ``update_message_rx_data`` mutate
   only the matched record (newest-first match).
4. ``update_message_delivery_any`` performs a cross-conversation scan
   and returns the entity_id of the conversation hosting the message
   (or None when no match).
5. ``cleanup_old_messages`` prunes by retention threshold for both
   cached and non-cached conversations, dropping empty index entries.
6. ``_evict_idle`` removes conversations from ``_loaded_conversations``
   once their last-access age exceeds
   ``MESSAGE_STORE_IDLE_EVICTION_SECONDS``.
7. ``search`` matches against text and sender, honors date-range
   bounds, and supports both scoped and cross-conversation queries.

The MessageStore is instantiated directly with a ``MockConfigEntry``;
PHACC's ``hass_storage`` fixture intercepts ``homeassistant.helpers.
storage.Store`` writes so no temporary directory is needed. Each test
calls ``await store.async_unload()`` (or relies on a fixture that
does so) to cancel debounced timers and avoid lingering TimerHandle
warnings.
"""
from __future__ import annotations

import logging
import time
from datetime import datetime, timedelta
from typing import Any
from unittest.mock import patch

import pytest
from homeassistant.core import HomeAssistant

from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.meshcore_chat.const import (
    MESSAGE_STORE_IDLE_EVICTION_SECONDS,
    OPT_MAX_MESSAGES_PER_CONVERSATION,
    OPT_MESSAGE_RETENTION_DAYS,
    STORAGE_KEY_CONVERSATION,
    STORAGE_KEY_INDEX,
)
from custom_components.meshcore_chat.message_store import (
    MessageStore,
    _backfill_messages,
)

DOMAIN = "meshcore_chat"


# ─── Fixtures ──────────────────────────────────────────────────────────


@pytest.fixture
def config_entry(hass: HomeAssistant) -> MockConfigEntry:
    """A registered MockConfigEntry with default (empty) options."""
    entry = MockConfigEntry(
        domain=DOMAIN,
        title="MeshCore Chat",
        entry_id="01TEST_ENTRY",
        data={},
        options={},
    )
    entry.add_to_hass(hass)
    return entry


@pytest.fixture
async def store(hass: HomeAssistant, config_entry: MockConfigEntry):
    """A loaded MessageStore ready for write/read operations."""
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    yield s
    await s.async_unload()


# ─── _backfill_messages ────────────────────────────────────────────────


def test_backfill_enriches_rx_log_path_nodes_and_hop_count() -> None:
    """rx_log entries with path/path_len gain path_nodes/hop_count."""
    msg = {
        "id": "m1",
        "rx_log_data": [{"path": "ab12cd34", "path_len": 4}],
    }
    assert _backfill_messages([msg]) is True
    rx = msg["rx_log_data"][0]
    assert rx["path_nodes"] == ["ab", "12", "cd", "34"]
    assert rx["hop_count"] == 4


def test_backfill_uses_path_hash_size_when_present() -> None:
    """rx_log path with explicit path_hash_size splits at that width."""
    msg = {
        "id": "m1a",
        "rx_log_data": [{"path": "aa11bb22cc33", "path_len": 3, "path_hash_size": 2}],
    }
    assert _backfill_messages([msg]) is True
    assert msg["rx_log_data"][0]["path_nodes"] == ["aa11", "bb22", "cc33"]


def test_backfill_derives_two_byte_width_without_path_hash_size() -> None:
    """Without path_hash_size, width is derived from len(path)/path_len."""
    msg = {
        "id": "m1b",
        "rx_log_data": [{"path": "aa11bb22cc33", "path_len": 3}],
    }
    assert _backfill_messages([msg]) is True
    rx = msg["rx_log_data"][0]
    assert rx["path_nodes"] == ["aa11", "bb22", "cc33"]
    assert rx["hop_count"] == 3


def test_backfill_promotes_stuck_pending_with_rx_log_data() -> None:
    """Outgoing pending message with rx_log_data is promoted to sent."""
    msg = {
        "id": "m2",
        "outgoing": True,
        "delivery_status": "pending",
        "rx_log_data": [{"hop_count": 2, "synthesized": False}],
    }
    assert _backfill_messages([msg]) is True
    assert msg["delivery_status"] == "sent"


def test_backfill_promotes_with_repeater_count_only() -> None:
    """Promotion path also fires when ``repeater_count`` > 0 and no rx_log."""
    msg = {
        "id": "m3",
        "outgoing": True,
        "delivery_status": "pending",
        "repeater_count": 1,
    }
    assert _backfill_messages([msg]) is True
    assert msg["delivery_status"] == "sent"


def test_backfill_synthesizes_rx_log_data_for_dm_with_hop_count() -> None:
    """DM with top-level hop_count but no rx_log_data gets a synth entry."""
    msg = {"id": "m4", "hop_count": 3, "snr": -7, "rssi": -90}
    assert _backfill_messages([msg]) is True
    assert msg["rx_log_data"] == [
        {"hop_count": 3, "synthesized": True, "snr": -7, "rssi": -90}
    ]


def test_backfill_is_idempotent() -> None:
    """A second pass over already-migrated records returns False."""
    msg = {
        "id": "m5",
        "outgoing": True,
        "delivery_status": "pending",
        "rx_log_data": [{"path": "ab", "path_len": 1}],
    }
    assert _backfill_messages([msg]) is True
    assert _backfill_messages([msg]) is False


def test_backfill_skips_non_dict_entries() -> None:
    """Defensive: non-dict items in messages list are skipped silently."""
    items: list[Any] = [None, "not a message", 42]
    assert _backfill_messages(items) is False


def test_backfill_hoists_global_flood_scope() -> None:
    """A channel message scoped "*" hoists flood_scope/region_scope to the
    top-level record (all per-repeater entries share one scope)."""
    msg = {
        "id": "fs1",
        "rx_log_data": [
            {"flood_scope": "*", "region_scope": False},
            {"flood_scope": "*", "region_scope": False},
        ],
    }
    assert _backfill_messages([msg]) is True
    assert msg["flood_scope"] == "*"
    assert msg["region_scope"] is False


def test_backfill_hoists_region_flood_scope() -> None:
    """A transport-scoped flood hoists the matched region name."""
    msg = {
        "id": "fs2",
        "rx_log_data": [{"flood_scope": "pl-mz", "region_scope": True}],
    }
    assert _backfill_messages([msg]) is True
    assert msg["flood_scope"] == "pl-mz"
    assert msg["region_scope"] is True


def test_backfill_unscoped_flood_hoists_region_scope_only() -> None:
    """An unscoped flood (flood_scope None, region_scope False) hoists
    region_scope but leaves flood_scope absent — the bubble shows nothing
    when '*' is not allowlisted (the default)."""
    msg = {
        "id": "fs3",
        "rx_log_data": [{"flood_scope": None, "region_scope": False}],
    }
    assert _backfill_messages([msg]) is True
    assert "flood_scope" not in msg
    assert msg["region_scope"] is False


def test_backfill_global_flood_self_derives_when_allowlisted() -> None:
    """A stock-upstream-shaped global flood (region_scope False, no
    flood_scope) self-derives the '*' label when the caller passes
    wildcard_global — proving the migration path works on stock upstream
    without the downstream integration patch."""
    msg = {
        "id": "fs3b",
        "rx_log_data": [{"region_scope": False}, {"region_scope": False}],
    }
    assert _backfill_messages([msg], wildcard_global=True) is True
    assert msg["flood_scope"] == "*"
    assert msg["region_scope"] is False


def test_backfill_dm_has_no_flood_scope() -> None:
    """A DM (synthesized rx_log, no scope fields) gets no top-level scope."""
    msg = {"id": "fs4", "hop_count": 2}
    assert _backfill_messages([msg]) is True  # synth path changes it
    assert "flood_scope" not in msg
    assert "region_scope" not in msg


# ─── store_message ─────────────────────────────────────────────────────


async def test_store_message_appends_and_indexes(store: MessageStore) -> None:
    """First store_message creates the conversation and indexes it."""
    msg = {
        "id": "a1",
        "timestamp": "2026-05-01T10:00:00",
        "sender": "Alice",
        "text": "hello",
    }
    await store.store_message("binary_sensor.alice", msg)

    cached = await store._ensure_loaded("binary_sensor.alice")
    assert cached == [msg]
    idx = store.get_message_index()
    assert idx["binary_sensor.alice"]["message_count"] == 1
    assert idx["binary_sensor.alice"]["last_sender"] == "Alice"
    assert idx["binary_sensor.alice"]["last_preview"] == "hello"


async def test_store_message_dedupes_by_id(store: MessageStore) -> None:
    """Storing the same message id twice keeps a single record."""
    msg = {
        "id": "dup",
        "timestamp": "2026-05-01T10:00:00",
        "sender": "Bob",
        "text": "hi",
    }
    assert await store.store_message("binary_sensor.bob", msg) is True
    # The repeat reports False, so it sends no phone notification.
    assert await store.store_message("binary_sensor.bob", msg) is False
    cached = await store._ensure_loaded("binary_sensor.bob")
    assert len(cached) == 1


async def test_store_message_sorts_by_timestamp(
    store: MessageStore,
) -> None:
    """Messages stored out of order land in chronological position.

    Drift fix. Real-world trigger: a delayed mesh
    event arrives after a more recent event has already been stored.
    Without bisect-insert, ``messages[-1]`` would be the most-recently-
    inserted message rather than the chronologically newest, breaking
    the read-cursor and lazy-load semantics built on it.
    """
    eid = "binary_sensor.drift"
    await store.store_message(
        eid,
        {"id": "t0", "timestamp": "2026-05-01T10:00:00", "sender": "x", "text": "first"},
    )
    await store.store_message(
        eid,
        {"id": "t2", "timestamp": "2026-05-01T10:02:00", "sender": "x", "text": "third"},
    )
    # Delayed event with timestamp BETWEEN the two already-stored.
    await store.store_message(
        eid,
        {"id": "t1", "timestamp": "2026-05-01T10:01:00", "sender": "x", "text": "second"},
    )
    cached = await store._ensure_loaded(eid)
    assert [m["id"] for m in cached] == ["t0", "t1", "t2"]


async def test_store_message_dedup_uses_chronological_window(
    store: MessageStore,
) -> None:
    """Dedup window is the newest-50-by-timestamp after the drift fix.

    ``messages[-50:]`` previously meant
    "the 50 most-recently-inserted records," which could let a duplicate
    of a delayed event slip through if it arrived after a flood of
    newer events. Since the drift fix, the dedup window is chronological, so
    a re-arriving delayed event is still caught.

    Sequence: store A (T0), then B (T-1, simulating a delayed event
    that lands AFTER A even though its timestamp is OLDER), then A
    again. Assert the second A is dedupped — i.e., the buffer still
    contains exactly two records and A is not duplicated.
    """
    eid = "binary_sensor.dedup"
    msg_a = {
        "id": "a",
        "timestamp": "2026-05-01T10:00:00",
        "sender": "x",
        "text": "alpha",
    }
    msg_b_delayed = {
        "id": "b",
        "timestamp": "2026-05-01T09:59:00",  # earlier than A
        "sender": "x",
        "text": "beta (delayed)",
    }
    await store.store_message(eid, msg_a)
    await store.store_message(eid, msg_b_delayed)
    # Re-store A — must be dedupped even though B (an older-timestamp
    # event) was the most recent INSERT.
    await store.store_message(eid, msg_a)
    cached = await store._ensure_loaded(eid)
    assert [m["id"] for m in cached] == ["b", "a"]


async def test_get_messages_returns_newest_after_drift(
    store: MessageStore,
) -> None:
    """``get_messages(limit=1)`` returns the chronologically newest record.

    Cursor snapshotting (``ws_mark_read``) calls
    ``get_messages(limit=1)`` to find the newest message ID. Since the
    drift fix, that contract holds even when events arrive out of
    order: ``messages[-limit:]`` is the newest N by timestamp, not by
    insertion order.
    """
    eid = "binary_sensor.newest"
    await store.store_message(
        eid,
        {"id": "t1", "timestamp": "2026-05-01T10:00:00", "sender": "x", "text": "one"},
    )
    await store.store_message(
        eid,
        {"id": "t3", "timestamp": "2026-05-01T10:02:00", "sender": "x", "text": "three"},
    )
    # Delayed event with timestamp BETWEEN t1 and t3 — most recent
    # insert, but NOT the chronologically newest.
    await store.store_message(
        eid,
        {"id": "t2", "timestamp": "2026-05-01T10:01:00", "sender": "x", "text": "two"},
    )
    newest = await store.get_messages(eid, limit=1)
    assert len(newest) == 1
    assert newest[0]["id"] == "t3"
    # Index should also reflect the chronologically newest message.
    assert store.get_message_index()[eid]["last_message_ts"] == "2026-05-01T10:02:00"
    assert store.get_message_index()[eid]["last_preview"] == "three"


async def test_store_message_fifo_trims_at_max(
    hass: HomeAssistant, config_entry: MockConfigEntry
) -> None:
    """Exceeding ``max_messages_per_conversation`` trims oldest first."""
    hass.config_entries.async_update_entry(
        config_entry, options={OPT_MAX_MESSAGES_PER_CONVERSATION: 3}
    )
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    try:
        for i in range(5):
            await s.store_message(
                "binary_sensor.cap",
                {
                    "id": f"m{i}",
                    "timestamp": f"2026-05-01T10:0{i}:00",
                    "sender": "n",
                    "text": f"msg {i}",
                },
            )
        cached = await s._ensure_loaded("binary_sensor.cap")
        assert [m["id"] for m in cached] == ["m2", "m3", "m4"]
        assert s.get_message_index()["binary_sensor.cap"]["message_count"] == 3
    finally:
        await s.async_unload()


# ─── _ensure_loaded backfill on first load ─────────────────────────────


async def test_ensure_loaded_runs_backfill_on_first_load(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
) -> None:
    """Records loaded for the first time are migrated in-place."""
    storage_key = (
        f"meshcore_chat.{config_entry.entry_id}.msgs.binary_sensor_alice"
    )
    hass_storage[storage_key] = {
        "version": 1,
        "minor_version": 1,
        "key": storage_key,
        "data": [
            {
                "id": "old1",
                "outgoing": True,
                "delivery_status": "pending",
                "repeater_count": 1,
            }
        ],
    }
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    try:
        loaded = await s._ensure_loaded("binary_sensor.alice")
        # stuck-pending promotion fires on first load.
        assert loaded[0]["delivery_status"] == "sent"
        assert "binary_sensor.alice" in s._conversation_dirty
    finally:
        await s.async_unload()


# ─── count_unread_after (cursor-derived unread count) ──────────────────


async def _seed_alpha_beta(store: MessageStore, eid: str) -> None:
    """Seed five chronological messages with mixed inbound/outgoing."""
    msgs = [
        {"id": "m1", "timestamp": "2026-05-01T10:00:00", "outgoing": False, "sender": "Alice", "text": "in1"},
        {"id": "m2", "timestamp": "2026-05-01T10:01:00", "outgoing": True,  "sender": "Me",    "text": "out1"},
        {"id": "m3", "timestamp": "2026-05-01T10:02:00", "outgoing": False, "sender": "Alice", "text": "in2"},
        {"id": "m4", "timestamp": "2026-05-01T10:03:00", "outgoing": False, "sender": "Alice", "text": "in3"},
        {"id": "m5", "timestamp": "2026-05-01T10:04:00", "outgoing": True,  "sender": "Me",    "text": "out2"},
    ]
    for m in msgs:
        await store.store_message(eid, m)


async def test_count_unread_after_with_no_cursor_counts_all_inbound(
    store: MessageStore,
) -> None:
    """``cursor_id=None`` returns the total inbound count.

    Fresh-install / never-read fallback. Inbound = ``not outgoing``;
    out of 5 seeded messages, 3 are inbound (m1, m3, m4).
    """
    eid = "binary_sensor.fresh"
    await _seed_alpha_beta(store, eid)
    assert await store.count_unread_after(eid, None) == 3


async def test_count_unread_after_with_cursor_counts_strictly_newer(
    store: MessageStore,
) -> None:
    """Cursor at m2 → m3 and m4 are newer inbound (m5 is outgoing)."""
    eid = "binary_sensor.cursor"
    await _seed_alpha_beta(store, eid)
    # m2 is the cursor; m3, m4 are newer inbound; m5 is newer outgoing.
    assert await store.count_unread_after(eid, "m2") == 2


async def test_count_unread_after_returns_zero_when_cursor_at_tail(
    store: MessageStore,
) -> None:
    """Cursor at the chronologically-newest message → 0 unread.

    An outgoing message stored after a fully-read
    state must not bump the badge. m5 is the newest message; counting
    after m5 returns 0 regardless of m5's outgoing status.
    """
    eid = "binary_sensor.tail"
    await _seed_alpha_beta(store, eid)
    assert await store.count_unread_after(eid, "m5") == 0


async def test_count_unread_after_orphan_cursor_falls_back_to_all_inbound(
    store: MessageStore,
) -> None:
    """Cursor not found in store → fallback to all-inbound count.

    Matches the divider's anchor-not-found path
    so the badge and the divider stay consistent. A pruned-or-orphaned
    cursor produces the same all-inbound count as a never-read
    conversation; cosmetically the badge inflates after extreme
    retention pruning, which is correct (1000+ messages have arrived
    since the last read).
    """
    eid = "binary_sensor.orphan"
    await _seed_alpha_beta(store, eid)
    assert await store.count_unread_after(eid, "msg_does_not_exist") == 3


async def test_count_unread_after_filters_outgoing(
    store: MessageStore,
) -> None:
    """Outgoing messages never count, regardless of cursor.

    Pin the ``not m.get('outgoing', False)`` filter — matches the
    legacy in-memory counter's behavior of incrementing only on
    inbound.
    """
    eid = "binary_sensor.outgoing"
    # Three outgoing-only messages.
    for i, ts in enumerate(("10:00", "10:01", "10:02")):
        await store.store_message(
            eid,
            {
                "id": f"o{i}",
                "timestamp": f"2026-05-01T{ts}:00",
                "outgoing": True,
                "sender": "Me",
                "text": f"out{i}",
            },
        )
    assert await store.count_unread_after(eid, None) == 0
    assert await store.count_unread_after(eid, "o0") == 0


async def test_count_unread_after_treats_missing_outgoing_as_inbound(
    hass: HomeAssistant, config_entry: MockConfigEntry
) -> None:
    """Defensive: a record without an ``outgoing`` field counts as inbound.

    The legacy counter relied on ``not record["outgoing"]`` (KeyError
    on missing). ``count_unread_after`` uses the more defensive
    ``not m.get("outgoing", False)``: missing → False → counted as
    inbound. Semantically matches the legacy ``not False`` branch and
    hardens against future callers that omit the field.
    """
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    try:
        # Bypass store_message so we don't normalize the record.
        eid = "binary_sensor.legacy"
        s._loaded_conversations[eid] = [
            {"id": "x1", "timestamp": "2026-05-01T10:00:00"},  # no `outgoing`
            {"id": "x2", "timestamp": "2026-05-01T10:01:00", "outgoing": True},
        ]
        # x1 is treated as inbound; x2 as outgoing → count_unread_after(None) == 1.
        assert await s.count_unread_after(eid, None) == 1
        # Cursor at x1 → only x2 newer, which is outgoing → 0.
        assert await s.count_unread_after(eid, "x1") == 0
    finally:
        await s.async_unload()


# ─── update_message_delivery / _rx_data ────────────────────────────────


async def test_update_message_delivery_finds_record(
    store: MessageStore,
) -> None:
    """update_message_delivery sets status + merges kwargs on the right record."""
    await store.store_message(
        "binary_sensor.eve",
        {
            "id": "u1",
            "timestamp": "2026-05-01T10:00:00",
            "sender": "Eve",
            "text": "first",
            "delivery_status": "pending",
        },
    )
    await store.store_message(
        "binary_sensor.eve",
        {
            "id": "u2",
            "timestamp": "2026-05-01T10:01:00",
            "sender": "Eve",
            "text": "second",
            "delivery_status": "pending",
        },
    )
    await store.update_message_delivery(
        "binary_sensor.eve", "u1", "delivered", attempt=2
    )
    cached = await store._ensure_loaded("binary_sensor.eve")
    by_id = {m["id"]: m for m in cached}
    assert by_id["u1"]["delivery_status"] == "delivered"
    assert by_id["u1"]["attempt"] == 2
    # u2 is unaffected.
    assert by_id["u2"]["delivery_status"] == "pending"


async def test_update_message_rx_data_sets_repeater_count(
    store: MessageStore,
) -> None:
    """update_message_rx_data sets rx_log_data and recomputes repeater_count."""
    await store.store_message(
        "binary_sensor.eve",
        {
            "id": "rx1",
            "timestamp": "2026-05-01T10:00:00",
            "sender": "Eve",
            "text": "trace me",
        },
    )
    rx = [{"hop_count": 1}, {"hop_count": 2}]
    await store.update_message_rx_data("binary_sensor.eve", "rx1", rx)
    cached = await store._ensure_loaded("binary_sensor.eve")
    assert cached[0]["rx_log_data"] == rx
    assert cached[0]["repeater_count"] == 2


async def test_update_message_rx_data_hoists_flood_scope(
    store: MessageStore,
) -> None:
    """A late RX_LOG correlation patch hoists flood_scope onto a message
    that carried no scope when first stored."""
    await store.store_message(
        "binary_sensor.eve",
        {
            "id": "rx2",
            "timestamp": "2026-05-01T10:05:00",
            "sender": "Eve",
            "text": "scoped late",
        },
    )
    before = await store._ensure_loaded("binary_sensor.eve")
    assert "flood_scope" not in before[0]

    rx = [{"hop_count": 1, "flood_scope": "*", "region_scope": False}]
    await store.update_message_rx_data("binary_sensor.eve", "rx2", rx)
    cached = await store._ensure_loaded("binary_sensor.eve")
    assert cached[0]["flood_scope"] == "*"
    assert cached[0]["repeater_count"] == 1


async def test_update_message_delivery_no_match_is_noop(
    store: MessageStore,
) -> None:
    """Updating a missing id silently no-ops (no exception raised)."""
    await store.store_message(
        "binary_sensor.eve",
        {"id": "real", "timestamp": "t", "sender": "x", "text": "y"},
    )
    await store.update_message_delivery(
        "binary_sensor.eve", "ghost", "delivered"
    )
    cached = await store._ensure_loaded("binary_sensor.eve")
    assert cached[0]["id"] == "real"
    assert "delivery_status" not in cached[0]


# ─── update_message_delivery_any ───────────────────────────────────────


async def test_update_message_delivery_any_finds_across_conversations(
    store: MessageStore,
) -> None:
    """Cross-conversation scan locates the matching message and updates."""
    await store.store_message(
        "binary_sensor.alpha",
        {"id": "a", "timestamp": "t1", "sender": "A", "text": "..."},
    )
    await store.store_message(
        "binary_sensor.beta",
        {"id": "b", "timestamp": "t2", "sender": "B", "text": "..."},
    )
    found = await store.update_message_delivery_any(
        "b", "delivered", final=True
    )
    assert found == "binary_sensor.beta"
    cached = await store._ensure_loaded("binary_sensor.beta")
    assert cached[0]["delivery_status"] == "delivered"
    assert cached[0]["final"] is True


async def test_update_message_delivery_any_returns_none_when_missing(
    store: MessageStore,
) -> None:
    """No matching id anywhere → returns None and leaves all records intact."""
    await store.store_message(
        "binary_sensor.alpha",
        {"id": "a", "timestamp": "t1", "sender": "A", "text": "..."},
    )
    found = await store.update_message_delivery_any(
        "nonexistent", "delivered"
    )
    assert found is None


# ─── cleanup_old_messages ──────────────────────────────────────────────


async def test_cleanup_old_messages_prunes_cached_path(
    hass: HomeAssistant, config_entry: MockConfigEntry
) -> None:
    """Cached conversations are pruned in-place; index reflects new count."""
    hass.config_entries.async_update_entry(
        config_entry, options={OPT_MESSAGE_RETENTION_DAYS: 1}
    )
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    try:
        old_ts = (datetime.now() - timedelta(days=5)).isoformat()
        new_ts = datetime.now().isoformat()
        await s.store_message(
            "binary_sensor.x",
            {"id": "old", "timestamp": old_ts, "sender": "x", "text": "old"},
        )
        await s.store_message(
            "binary_sensor.x",
            {"id": "new", "timestamp": new_ts, "sender": "x", "text": "new"},
        )
        # Conversation is now in _loaded_conversations (cached path).
        assert "binary_sensor.x" in s._loaded_conversations
        await s.cleanup_old_messages()
        cached = s._loaded_conversations["binary_sensor.x"]
        assert [m["id"] for m in cached] == ["new"]
        assert s.get_message_index()["binary_sensor.x"]["message_count"] == 1
    finally:
        await s.async_unload()


async def test_cleanup_old_messages_prunes_non_cached_path(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
) -> None:
    """Non-cached conversations are loaded transiently, pruned, saved."""
    hass.config_entries.async_update_entry(
        config_entry, options={OPT_MESSAGE_RETENTION_DAYS: 1}
    )
    old_ts = (datetime.now() - timedelta(days=10)).isoformat()
    new_ts = datetime.now().isoformat()
    eid = "binary_sensor.y"
    safe = eid.replace(".", "_")
    conv_key = f"meshcore_chat.{config_entry.entry_id}.msgs.{safe}"
    index_key = f"meshcore_chat.{config_entry.entry_id}.message_index"
    hass_storage[conv_key] = {
        "version": 1,
        "minor_version": 1,
        "key": conv_key,
        "data": [
            {"id": "stale", "timestamp": old_ts, "sender": "y", "text": "old"},
            {"id": "fresh", "timestamp": new_ts, "sender": "y", "text": "new"},
        ],
    }
    hass_storage[index_key] = {
        "version": 1,
        "minor_version": 1,
        "key": index_key,
        "data": {
            eid: {
                "message_count": 2,
                "last_message_ts": new_ts,
                "last_sender": "y",
                "last_preview": "new",
            }
        },
    }
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    try:
        # Conversation is NOT in _loaded_conversations.
        assert eid not in s._loaded_conversations
        await s.cleanup_old_messages()
        # Storage now contains only the fresh message; index count = 1.
        saved = hass_storage[conv_key]["data"]
        assert [m["id"] for m in saved] == ["fresh"]
        assert s.get_message_index()[eid]["message_count"] == 1
        # Still not cached after the non-cached prune path.
        assert eid not in s._loaded_conversations
    finally:
        await s.async_unload()


async def test_cleanup_drops_index_entry_when_emptied(
    hass: HomeAssistant, config_entry: MockConfigEntry
) -> None:
    """Conversation with all messages older than retention is removed from index."""
    hass.config_entries.async_update_entry(
        config_entry, options={OPT_MESSAGE_RETENTION_DAYS: 1}
    )
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    try:
        old_ts = (datetime.now() - timedelta(days=5)).isoformat()
        await s.store_message(
            "binary_sensor.empty",
            {"id": "g1", "timestamp": old_ts, "sender": "z", "text": "gone"},
        )
        await s.cleanup_old_messages()
        assert "binary_sensor.empty" not in s.get_message_index()
    finally:
        await s.async_unload()


# ─── idle eviction ─────────────────────────────────────────────────────


async def test_evict_idle_drops_stale_conversation(
    store: MessageStore,
) -> None:
    """Conversations whose last_access is older than the window are evicted."""
    await store.store_message(
        "binary_sensor.idle",
        {"id": "x", "timestamp": "t", "sender": "s", "text": "..."},
    )
    assert "binary_sensor.idle" in store._loaded_conversations
    # Simulate the conversation having been idle longer than the threshold.
    store._conversation_last_access["binary_sensor.idle"] = (
        time.time() - MESSAGE_STORE_IDLE_EVICTION_SECONDS - 10
    )
    await store._evict_idle()
    assert "binary_sensor.idle" not in store._loaded_conversations


async def test_evict_idle_keeps_recently_accessed(
    store: MessageStore,
) -> None:
    """Recently-accessed conversations remain in the cache."""
    await store.store_message(
        "binary_sensor.fresh",
        {"id": "y", "timestamp": "t", "sender": "s", "text": "..."},
    )
    # last_access was just set inside store_message → still fresh.
    await store._evict_idle()
    assert "binary_sensor.fresh" in store._loaded_conversations


# ─── search ─────────────────────────────────────────────────────────────


async def test_search_matches_text_and_sender(store: MessageStore) -> None:
    """search() returns hits on either text or sender; entity_id is added."""
    await store.store_message(
        "binary_sensor.alpha",
        {
            "id": "1",
            "timestamp": "2026-04-30T10:00:00",
            "sender": "Alice",
            "text": "find this rabbit",
        },
    )
    await store.store_message(
        "binary_sensor.alpha",
        {
            "id": "2",
            "timestamp": "2026-04-30T10:05:00",
            "sender": "rabbit_user",
            "text": "unrelated",
        },
    )
    await store.store_message(
        "binary_sensor.alpha",
        {
            "id": "3",
            "timestamp": "2026-04-30T10:10:00",
            "sender": "Bob",
            "text": "no match",
        },
    )
    hits = await store.search("rabbit")
    assert {h["id"] for h in hits} == {"1", "2"}
    assert all(h["entity_id"] == "binary_sensor.alpha" for h in hits)


async def test_search_matches_a_room_post_writer(store: MessageStore) -> None:
    """A room server post is found by its writer's name, not only the room's."""
    await store.store_message(
        "binary_sensor.room",
        {
            "id": "1",
            "timestamp": "2026-12-08T10:00:00",
            "sender": "Hilltop Room",
            "text": "Anyone seen the new repeater?",
            "author": "Dana",
            "signature": "a1b2c3d4",
        },
    )
    await store.store_message(
        "binary_sensor.room",
        {
            "id": "2",
            "timestamp": "2026-12-08T10:05:00",
            "sender": "Hilltop Room",
            "text": "no writer known",
            "author": None,
            "signature": "ffeeddcc",
        },
    )
    assert {h["id"] for h in await store.search("dana")} == {"1"}
    assert {h["id"] for h in await store.search("hilltop")} == {"1", "2"}


async def test_search_honors_date_range(store: MessageStore) -> None:
    """from_date/to_date bounds exclude messages outside the window."""
    await store.store_message(
        "binary_sensor.r",
        {
            "id": "old",
            "timestamp": "2026-04-01T00:00:00",
            "sender": "x",
            "text": "rabbit gone",
        },
    )
    await store.store_message(
        "binary_sensor.r",
        {
            "id": "mid",
            "timestamp": "2026-04-15T00:00:00",
            "sender": "x",
            "text": "rabbit here",
        },
    )
    await store.store_message(
        "binary_sensor.r",
        {
            "id": "new",
            "timestamp": "2026-05-01T00:00:00",
            "sender": "x",
            "text": "rabbit too late",
        },
    )
    hits = await store.search(
        "rabbit",
        from_date="2026-04-10T00:00:00",
        to_date="2026-04-20T00:00:00",
    )
    assert [h["id"] for h in hits] == ["mid"]


async def test_search_scoped_vs_cross_conversation(
    store: MessageStore,
) -> None:
    """entity_id arg scopes the search to a single conversation."""
    await store.store_message(
        "binary_sensor.left",
        {"id": "L", "timestamp": "t1", "sender": "x", "text": "needle"},
    )
    await store.store_message(
        "binary_sensor.right",
        {"id": "R", "timestamp": "t2", "sender": "x", "text": "needle"},
    )
    cross = await store.search("needle")
    assert {h["id"] for h in cross} == {"L", "R"}
    scoped = await store.search("needle", entity_id="binary_sensor.left")
    assert {h["id"] for h in scoped} == {"L"}


# ─── storage hardening: corrupt-load validation ────────────────────────
#
# HA's Store does no type validation. A corrupt or wrong-shape store file
# must be logged and discarded in memory (falling back to empty) WITHOUT
# rewriting the on-disk file, so the data is recoverable and a single bad
# read does not poison the pipeline or raise.

ENTRY_ID = "01TEST_ENTRY"
_INDEX_KEY = STORAGE_KEY_INDEX.format(entry_id=ENTRY_ID)


def _conv_key(entity_id: str) -> str:
    return STORAGE_KEY_CONVERSATION.format(
        entry_id=ENTRY_ID, safe_entity_id=entity_id.replace(".", "_")
    )


def _seed(hass_storage: dict, key: str, data: Any) -> None:
    """Pre-populate PHACC's storage dict so async_load returns ``data``."""
    hass_storage[key] = {
        "version": 1,
        "minor_version": 1,
        "key": key,
        "data": data,
    }


async def test_async_load_index_corrupt_type_falls_back(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A non-dict index payload is logged and discarded; file left intact."""
    caplog.set_level(logging.ERROR)
    _seed(hass_storage, _INDEX_KEY, ["not", "a", "dict"])

    s = MessageStore(hass, config_entry)
    await s.async_load_index()

    assert s.get_message_index() == {}
    assert "corrupt message index" in caplog.text
    # On-disk file is NOT rewritten on the bad-load path.
    assert hass_storage[_INDEX_KEY]["data"] == ["not", "a", "dict"]
    await s.async_unload()


async def test_ensure_loaded_corrupt_type_falls_back(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A non-list conversation payload loads as empty; file left intact."""
    caplog.set_level(logging.ERROR)
    eid = "binary_sensor.alice"
    _seed(hass_storage, _conv_key(eid), {"corrupt": "dict"})

    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    messages = await s._ensure_loaded(eid)

    assert messages == []
    assert "corrupt message store" in caplog.text
    assert eid in caplog.text
    # The corrupt file is preserved (not overwritten by the load).
    assert hass_storage[_conv_key(eid)]["data"] == {"corrupt": "dict"}
    await s.async_unload()


async def test_load_for_search_corrupt_type_falls_back(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """The non-caching search load also validates the stored shape.

    ``_load_for_search`` does its own ``async_load`` and does NOT route
    through ``_ensure_loaded``, so it needs its own guard — otherwise a
    corrupt store is unguarded whenever a conversation is searched while
    it is not open.
    """
    caplog.set_level(logging.ERROR)
    eid = "binary_sensor.bob"
    _seed(hass_storage, _conv_key(eid), 12345)  # an int — not a list

    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    result = await s._load_for_search(eid)

    assert result == []
    assert "corrupt message store" in caplog.text
    assert hass_storage[_conv_key(eid)]["data"] == 12345
    await s.async_unload()


# ─── storage hardening: flush dirty-retention on save failure ──────────


async def test_flush_retains_dirty_and_logs_once_on_save_failure(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A failed per-conversation save keeps its dirty flag for retry.

    The previous flush cleared ``_conversation_dirty`` unconditionally,
    so a save that never reached disk silently lost the data. Now a
    failed save retains the entity_id (passive retry) and emits exactly
    one aggregated error per flush — no per-message log spam even when the
    store is permanently broken.
    """
    caplog.set_level(logging.ERROR)
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    eid = "binary_sensor.alice"
    await s.store_message(
        eid, {"id": "m1", "timestamp": "2026-01-01T00:00:00", "text": "hi"}
    )
    assert eid in s._conversation_dirty

    conv_store = s._conversation_stores[eid]
    with patch.object(
        conv_store, "async_save", side_effect=OSError("disk full")
    ):
        for _ in range(3):
            caplog.clear()
            await s.flush()
            # Dirty flag retained for the next flush (no silent loss).
            assert eid in s._conversation_dirty
            # Exactly one aggregated error line per flush.
            queued = [
                r for r in caplog.records if "remain queued" in r.getMessage()
            ]
            assert len(queued) == 1

    # With saving healthy again, a flush clears the dirty set.
    await s.flush()
    assert eid not in s._conversation_dirty
    await s.async_unload()


# ─── storage hardening: retention-cleanup guards ───────────────────────


async def test_cleanup_skips_corrupt_noncached_store(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A corrupt (non-list) store is logged and skipped; index retained."""
    caplog.set_level(logging.ERROR)
    eid = "binary_sensor.alice"
    _seed(
        hass_storage,
        _INDEX_KEY,
        {
            eid: {
                "message_count": 1,
                "last_message_ts": "old",
                "last_sender": "x",
                "last_preview": "p",
            }
        },
    )
    _seed(hass_storage, _conv_key(eid), {"corrupt": "dict"})

    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    await s.cleanup_old_messages()  # must not raise

    assert eid in s.get_message_index()  # index untouched
    assert "corrupt message store" in caplog.text
    assert hass_storage[_conv_key(eid)]["data"] == {"corrupt": "dict"}
    await s.async_unload()


async def test_cleanup_save_failure_leaves_index_untouched(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
    caplog: pytest.LogCaptureFixture,
) -> None:
    """A save failure during prune is logged and the index entry is kept.

    Leaving the index untouched means the next cleanup run retries the
    prune rather than recording a trim that never reached disk.
    """
    caplog.set_level(logging.ERROR)
    eid = "binary_sensor.alice"
    old_ts = (datetime.now() - timedelta(days=200)).isoformat()
    _seed(
        hass_storage,
        _INDEX_KEY,
        {
            eid: {
                "message_count": 1,
                "last_message_ts": old_ts,
                "last_sender": "x",
                "last_preview": "old",
            }
        },
    )
    _seed(
        hass_storage,
        _conv_key(eid),
        [{"id": "m1", "timestamp": old_ts, "text": "old"}],
    )

    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    # Pre-create the conversation store so cleanup reuses this instance and
    # the patched save is the one it calls.
    conv_store = s._store_for(eid)
    with patch.object(
        conv_store, "async_save", side_effect=OSError("disk full")
    ):
        await s.cleanup_old_messages()  # must not raise

    assert eid in s.get_message_index()  # index NOT mutated → retry next run
    assert "retention cleanup" in caplog.text
    await s.async_unload()


# ─── async_delete_conversation ─────────────────────────────────────────


async def test_delete_conversation_removes_memory_index_and_disk(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
) -> None:
    """A deleted conversation is gone everywhere, and others stay."""
    gone = "binary_sensor.meshcore_abcdef_ch_3_messages"
    kept = "binary_sensor.meshcore_abcdef_ch_4_messages"
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    try:
        for eid in (gone, kept):
            await s.store_message(
                eid,
                {"id": f"m-{eid}", "timestamp": "2026-12-21T10:00:00",
                 "sender": "A", "text": "hi"},
            )
        await s.flush()
        conv_key = f"meshcore_chat.{config_entry.entry_id}.msgs.{gone.replace('.', '_')}"
        assert conv_key in hass_storage

        assert await s.async_delete_conversation(gone) is True

        assert gone not in s.get_message_index()
        assert gone not in s._loaded_conversations
        assert gone not in s._msg_save_timers
        assert conv_key not in hass_storage
        assert await s.get_messages(gone) == []
        assert kept in s.get_message_index()
        assert len(await s.get_messages(kept)) == 1
    finally:
        await s.async_unload()

    # A fresh store (as after a restart) sees nothing for the deleted one.
    s2 = MessageStore(hass, config_entry)
    await s2.async_load_index()
    try:
        assert gone not in s2.get_message_index()
        assert await s2.get_messages(gone) == []
        assert kept in s2.get_message_index()
    finally:
        await s2.async_unload()


async def test_delete_conversation_cancels_a_pending_save(
    store: MessageStore, hass_storage: dict, config_entry: MockConfigEntry
) -> None:
    """An unsaved message is not written back after the delete."""
    eid = "binary_sensor.meshcore_abcdef_ch_1_messages"
    await store.store_message(
        eid, {"id": "x", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    assert eid in store._msg_save_timers

    await store.async_delete_conversation(eid)
    await store.flush()

    conv_key = f"meshcore_chat.{config_entry.entry_id}.msgs.{eid.replace('.', '_')}"
    assert conv_key not in hass_storage
    assert eid not in store.get_message_index()


async def test_delete_waits_for_a_write_already_under_way(
    store: MessageStore, hass_storage: dict, config_entry: MockConfigEntry
) -> None:
    """A save in progress finishes first; the file is then removed, not recreated."""
    import asyncio

    eid = "binary_sensor.meshcore_abcdef_ch_2_messages"
    await store.store_message(
        eid, {"id": "w", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    conv_store = store._store_for(eid)
    real_save = conv_store.async_save
    started = asyncio.Event()
    release = asyncio.Event()

    async def slow_save(data):
        started.set()
        await release.wait()
        await real_save(data)

    conv_key = f"meshcore_chat.{config_entry.entry_id}.msgs.{eid.replace('.', '_')}"
    with patch.object(conv_store, "async_save", side_effect=slow_save):
        save_task = asyncio.ensure_future(store._save_conversation(eid))
        await started.wait()
        delete_task = asyncio.ensure_future(store.async_delete_conversation(eid))
        await asyncio.sleep(0)
        assert not delete_task.done()  # waits for the write
        release.set()
        await save_task
        await delete_task

    assert conv_key not in hass_storage


async def test_evict_idle_survives_a_delete_during_its_save(
    store: MessageStore,
) -> None:
    """A conversation deleted while eviction saves it does not crash eviction."""
    eid = "binary_sensor.meshcore_abcdef_ch_5_messages"
    await store.store_message(
        eid, {"id": "e", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    store._conversation_last_access[eid] = 0  # long idle
    real_save = store._save_conversation

    async def save_then_delete(entity_id):
        await real_save(entity_id)
        store._loaded_conversations.pop(entity_id, None)

    with patch.object(store, "_save_conversation", side_effect=save_then_delete):
        await store._evict_idle()  # must not raise
    assert eid not in store._loaded_conversations


async def test_evict_idle_keeps_a_conversation_restarted_during_its_save(
    store: MessageStore,
) -> None:
    """Deleted and given a new message mid-save: the new message stays."""
    eid = "binary_sensor.meshcore_abcdef_ch_6_messages"
    await store.store_message(
        eid, {"id": "old", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    store._conversation_last_access[eid] = 0
    real_save = store._save_conversation

    async def save_then_restart(entity_id):
        await real_save(entity_id)
        await store.async_delete_conversation(entity_id)
        await store.store_message(
            entity_id,
            {"id": "new", "timestamp": "2026-12-21T11:00:00", "sender": "B", "text": "n"},
        )

    with patch.object(store, "_save_conversation", side_effect=save_then_restart):
        await store._evict_idle()
    assert [m["id"] for m in store._loaded_conversations[eid]] == ["new"]


async def test_evict_idle_keeps_a_message_that_arrived_during_its_save(
    store: MessageStore,
) -> None:
    """A message stored while eviction saves stays in memory and unsaved-marked."""
    eid = "binary_sensor.meshcore_abcdef_ch_8_messages"
    await store.store_message(
        eid, {"id": "a", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    store._conversation_last_access[eid] = 0
    conv_store = store._store_for(eid)
    real_save = conv_store.async_save

    async def save_with_arrival(data):
        snapshot = list(data)
        await store.store_message(
            eid, {"id": "b", "timestamp": "2026-12-21T10:01:00", "sender": "B", "text": "u"}
        )
        await real_save(snapshot)

    with patch.object(conv_store, "async_save", side_effect=save_with_arrival):
        await store._evict_idle()
    assert [m["id"] for m in store._loaded_conversations[eid]] == ["a", "b"]
    assert eid in store._conversation_dirty


async def test_flush_waits_for_a_save_under_way_and_keeps_its_failure(
    store: MessageStore,
) -> None:
    """Flush does not finish early while a save is written, and retries its failure."""
    import asyncio

    eid = "binary_sensor.meshcore_abcdef_ch_9_messages"
    await store.store_message(
        eid, {"id": "f", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    conv_store = store._store_for(eid)
    started = asyncio.Event()
    release = asyncio.Event()
    calls = []

    async def failing_then_ok(data):
        calls.append(len(data))
        if len(calls) == 1:
            started.set()
            await release.wait()
            raise OSError("disk")

    with patch.object(conv_store, "async_save", side_effect=failing_then_ok):
        save_task = asyncio.ensure_future(store._save_conversation(eid))
        await started.wait()
        flush_task = asyncio.ensure_future(store.flush())
        await asyncio.sleep(0)
        release.set()
        await save_task
        await flush_task

    # The failed in-flight save was retried by flush, which then succeeded.
    assert len(calls) == 2
    assert eid not in store._conversation_dirty


def _seed_old_conversation(hass, config_entry, hass_storage, eid):
    hass.config_entries.async_update_entry(
        config_entry, options={OPT_MESSAGE_RETENTION_DAYS: 1}
    )
    old_ts = (datetime.now() - timedelta(days=10)).isoformat()
    new_ts = datetime.now().isoformat()
    conv_key = f"meshcore_chat.{config_entry.entry_id}.msgs.{eid.replace('.', '_')}"
    _seed(hass_storage, conv_key, [
        {"id": "stale", "timestamp": old_ts, "sender": "y", "text": "old"},
        {"id": "kept", "timestamp": new_ts, "sender": "y", "text": "old channel"},
    ])
    _seed(hass_storage, f"meshcore_chat.{config_entry.entry_id}.message_index", {
        eid: {"message_count": 2, "last_message_ts": new_ts,
              "last_sender": "y", "last_preview": "old channel"},
    })
    return conv_key


async def test_cleanup_skips_a_conversation_deleted_before_it_is_read(
    hass: HomeAssistant, config_entry: MockConfigEntry, hass_storage: dict
) -> None:
    """A delete whose file removal is still waiting: cleanup must not rewrite the file."""
    import asyncio

    first = "binary_sensor.meshcore_abcdef_ch_1_messages"
    eid = "binary_sensor.meshcore_abcdef_ch_10_messages"
    _seed_old_conversation(hass, config_entry, hass_storage, first)
    conv_key = _seed_old_conversation(hass, config_entry, hass_storage, eid)
    index_key = f"meshcore_chat.{config_entry.entry_id}.message_index"
    hass_storage[index_key]["data"][first] = dict(hass_storage[index_key]["data"][eid])
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    # Cleanup walks the index in order; delete the one it reaches second.
    other, target = list(s.get_message_index())
    target_key = f"meshcore_chat.{config_entry.entry_id}.msgs.{target.replace('.', '_')}"
    try:
        # Hold the write lock: cleanup reads the first conversation and waits
        # to save it; the delete of the second drops its index entry and waits.
        await s._write_lock.acquire()
        cleanup_task = asyncio.ensure_future(s.cleanup_old_messages())
        for _ in range(5):
            await asyncio.sleep(0)
        delete_task = asyncio.ensure_future(s.async_delete_conversation(target))
        for _ in range(5):
            await asyncio.sleep(0)
        assert target not in s.get_message_index()
        assert not cleanup_task.done() and not delete_task.done()
        s._write_lock.release()
        await delete_task
        await cleanup_task
        assert target_key not in hass_storage
        assert other in s.get_message_index()
    finally:
        await s.async_unload()


async def test_cleanup_survives_a_delete_during_its_save(
    hass: HomeAssistant, config_entry: MockConfigEntry, hass_storage: dict
) -> None:
    """A delete landing while cleanup writes does not crash cleanup."""
    eid = "binary_sensor.meshcore_abcdef_ch_11_messages"
    _seed_old_conversation(hass, config_entry, hass_storage, eid)
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    conv_store = s._store_for(eid)
    real_save = conv_store.async_save

    async def save_then_drop_index(data):
        await real_save(data)
        s._message_index.pop(eid, None)  # as a delete waiting on the lock would

    try:
        with patch.object(conv_store, "async_save", side_effect=save_then_drop_index):
            await s.cleanup_old_messages()  # must not raise KeyError
        assert eid not in s.get_message_index()
    finally:
        await s.async_unload()


async def test_cancelled_save_stays_marked_unsaved(store: MessageStore) -> None:
    """A write cancelled part-way (as at shutdown) keeps the conversation unsaved."""
    import asyncio

    eid = "binary_sensor.meshcore_abcdef_ch_12_messages"
    await store.store_message(
        eid, {"id": "c", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    with patch.object(
        store._store_for(eid), "async_save", side_effect=asyncio.CancelledError()
    ):
        with pytest.raises(asyncio.CancelledError):
            await store._save_conversation(eid)
    assert eid in store._conversation_dirty
    assert eid not in store._saving


async def test_evict_idle_skips_a_conversation_being_written(
    store: MessageStore,
) -> None:
    """While its write is under way, a conversation is not evicted."""
    eid = "binary_sensor.meshcore_abcdef_ch_13_messages"
    await store.store_message(
        eid, {"id": "s", "timestamp": "2026-12-21T10:00:00", "sender": "A", "text": "t"}
    )
    store._conversation_last_access[eid] = 0
    store._conversation_dirty.discard(eid)  # the write cleared it
    store._saving.add(eid)
    try:
        await store._evict_idle()
        assert eid in store._loaded_conversations
    finally:
        store._saving.discard(eid)


async def test_cleanup_does_not_write_back_a_conversation_restarted_meanwhile(
    hass: HomeAssistant,
    config_entry: MockConfigEntry,
    hass_storage: dict,
) -> None:
    """Retention cleanup skips a conversation deleted and restarted while it read it."""
    hass.config_entries.async_update_entry(
        config_entry, options={OPT_MESSAGE_RETENTION_DAYS: 1}
    )
    old_ts = (datetime.now() - timedelta(days=10)).isoformat()
    new_ts = datetime.now().isoformat()
    eid = "binary_sensor.meshcore_abcdef_ch_7_messages"
    conv_key = f"meshcore_chat.{config_entry.entry_id}.msgs.{eid.replace('.', '_')}"
    _seed(hass_storage, conv_key, [
        {"id": "stale", "timestamp": old_ts, "sender": "y", "text": "old"},
        {"id": "kept", "timestamp": new_ts, "sender": "y", "text": "old channel"},
    ])
    _seed(hass_storage, f"meshcore_chat.{config_entry.entry_id}.message_index", {
        eid: {"message_count": 2, "last_message_ts": new_ts,
              "last_sender": "y", "last_preview": "old channel"},
    })
    s = MessageStore(hass, config_entry)
    await s.async_load_index()
    conv_store = s._store_for(eid)
    real_load = conv_store.async_load

    async def load_then_restart():
        data = await real_load()
        await s.async_delete_conversation(eid)
        await s.store_message(
            eid, {"id": "fresh", "timestamp": new_ts, "sender": "z", "text": "new channel"}
        )
        await s.flush()
        return data

    try:
        with patch.object(conv_store, "async_load", side_effect=load_then_restart):
            await s.cleanup_old_messages()
        assert [m["id"] for m in hass_storage[conv_key]["data"]] == ["fresh"]
    finally:
        await s.async_unload()


async def test_delete_conversation_without_messages_returns_false(
    store: MessageStore,
) -> None:
    """Deleting a conversation that never stored anything is harmless."""
    assert await store.async_delete_conversation("binary_sensor.none") is False
    assert "binary_sensor.none" not in store.get_message_index()
