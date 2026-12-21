"""Per-conversation persistent message store for MeshCore Chat.

Lifted from the upstream `meshcore` coordinator and decoupled — this
class owns its own state and storage, and has no
reference to a coordinator. The companion integration owns one instance
per config entry and stores it under
``hass.data["meshcore_chat"][entry_id]["store"]``.

Adaptations from the upstream version:

1. No coordinator coupling — `_loaded_conversations` and friends are
   instance attributes here, not borrowed from a coordinator.
2. Storage key prefix is ``meshcore_chat.*`` instead of ``meshcore.*``
   (avoids file collisions if a similar feature ever lands in core).
3. Tunables (max-per-conversation, retention days) are read from
   ``ConfigEntry.options`` with constants from ``const.py`` as defaults.
4. The store is agnostic about message *contents* — it accepts whatever
   dict the listeners produce. Missing fields like ``hop_count`` and
   ``snr`` (currently absent on incoming-DM events upstream) are simply
   not present in the stored record. No code change
   needed when those fields start arriving.
"""
from __future__ import annotations

import asyncio
import bisect
import logging
import time
from datetime import datetime, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    DEFAULT_MAX_MESSAGES_PER_CONVERSATION,
    DEFAULT_MESSAGE_RETENTION_DAYS,
    MESSAGE_STORE_IDLE_EVICTION_SECONDS,
    MESSAGE_STORE_SAVE_DELAY_SECONDS,
    OPT_MAX_MESSAGES_PER_CONVERSATION,
    OPT_MESSAGE_RETENTION_DAYS,
    STORAGE_KEY_CONVERSATION,
    STORAGE_KEY_INDEX,
    STORAGE_VERSION,
)
from .utils import (
    enrich_rx_log_entries,
    hoist_flood_scope,
    wildcard_global_allowlisted,
)

_LOGGER = logging.getLogger(__name__)


def _safe_id(entity_id: str) -> str:
    """Convert an entity_id to a filename-safe component."""
    return entity_id.replace(".", "_")


def _backfill_messages(
    messages: list[dict], wildcard_global: bool = False
) -> bool:
    """One-time, in-place migration of stored records.

    Four backfills:

    1. Enrich rx_log entries with ``path_nodes``/``hop_count`` derived
       from ``path``/``path_len``. The upstream coordinator this companion
       consumes emits the raw fields but not the convenience aliases the
       frontend reads — so existing records show "0 hops" until enriched.

    2. Hoist inbound region scope (``flood_scope``/``region_scope``) from
       the per-repeater rx_log entries to a top-level record field, so
       existing stored channel messages show their scope after this
       migration without re-deriving from the array on every render.

    3. Promote stuck outgoing messages from ``delivery_status="pending"``
       to ``"sent"`` when there's clear evidence the message hit the air
       (``repeater_count > 0`` or non-empty ``rx_log_data``). Pre-fix
       outgoing records all defaulted to "pending" and never advanced
       because progressive delivery_update events also defaulted to
       "pending". This unsticks them on next load.

    4. Synth a single-entry ``rx_log_data`` for DMs that carry top-level
       ``hop_count`` but no ``rx_log_data``. The frontend route popup keys
       off ``rx_log_data``; without this, DMs (which never get RX_LOG
       correlation) wouldn't show route metadata. Mirrors the live-message
       synth in ``__init__.py`` so existing stored DMs benefit too.

    Returns True if anything changed — caller should mark the
    conversation dirty so the migration persists on next save.
    """
    changed = False
    for m in messages:
        if not isinstance(m, dict):
            continue
        rx = m.get("rx_log_data")
        if rx and enrich_rx_log_entries(rx):
            changed = True
        # Hoist inbound region scope from the (now enriched) rx_log entries
        # to a top-level field so existing stored channel messages show
        # their scope after this migration runs.
        if hoist_flood_scope(m, wildcard_global):
            changed = True
        if (
            m.get("outgoing")
            and m.get("delivery_status") == "pending"
            and (m.get("repeater_count") or rx)
        ):
            m["delivery_status"] = "sent"
            changed = True
        # Synth rx_log_data for DMs with top-level hop_count and no rx_log.
        # Skip None values for snr/rssi — frontend would render "RSSI: null"
        # otherwise.
        if m.get("hop_count") is not None and not m.get("rx_log_data"):
            synth: dict = {"hop_count": m["hop_count"], "synthesized": True}
            if m.get("snr") is not None:
                synth["snr"] = m["snr"]
            if m.get("rssi") is not None:
                synth["rssi"] = m["rssi"]
            m["rx_log_data"] = [synth]
            changed = True
    return changed


def _coerce_message_list(stored: Any, entity_id: str) -> list[dict]:
    """Return a validated conversation message list, or ``[]`` on a bad shape.

    HA's ``Store`` does no type validation, so a corrupted or wrong-shape
    store file (for example a dict where a list is expected) would otherwise
    flow straight into the message pipeline and raise deep in rendering. On
    an unexpected type we log at ``error`` with the observed type and fall
    back to an empty list. We deliberately do NOT rewrite the store here, so
    the corrupt on-disk file is preserved for manual recovery and only a
    later legitimate save replaces it with good data.
    """
    if stored is None:
        return []
    if not isinstance(stored, list):
        _LOGGER.error(
            "Discarding corrupt message store for %s: expected a list, got "
            "%s — falling back to empty (on-disk file left intact)",
            entity_id,
            type(stored).__name__,
        )
        return []
    return stored


class MessageStore:
    """Per-conversation persistent message storage with lazy loading and idle eviction.

    Owns:
      - A lightweight always-in-memory index (one entry per conversation:
        message_count, last_message_ts, last_sender, last_preview).
      - A pool of per-conversation Store handles (created lazily).
      - An LRU-like cache of fully loaded conversations (evicted after 5 min idle).
      - Debounced save timers per conversation and one for the index.
    """

    def __init__(self, hass: HomeAssistant, config_entry: ConfigEntry) -> None:
        """Initialize the message store. Call ``async_load_index`` before use."""
        self.hass = hass
        self.config_entry = config_entry

        # Lightweight index — always in memory after async_load_index.
        self._message_index_store: Store[dict] = Store(
            hass,
            STORAGE_VERSION,
            STORAGE_KEY_INDEX.format(entry_id=config_entry.entry_id),
        )
        self._message_index: dict[str, dict] = {}

        # Per-conversation data — loaded on demand, evicted when idle.
        self._loaded_conversations: dict[str, list[dict]] = {}
        self._load_lock = asyncio.Lock()
        # Held around every conversation file write and around a delete's
        # file removal, so a write already under way finishes before the
        # file is removed and cannot recreate it afterwards.
        self._write_lock = asyncio.Lock()
        # Conversations whose file is being written right now. Their unsaved
        # mark is already cleared, so eviction must not take that as saved.
        self._saving: set[str] = set()
        self._conversation_stores: dict[str, Store] = {}
        self._conversation_dirty: set[str] = set()
        self._conversation_last_access: dict[str, float] = {}

        # Timers for debounced saves and idle eviction.
        self._msg_save_timers: dict[str, asyncio.TimerHandle | None] = {}
        self._index_save_timer: asyncio.TimerHandle | None = None
        self._eviction_timer: asyncio.TimerHandle | None = None

    # ── lifecycle ──────────────────────────────────────────────────────────

    async def async_load_index(self) -> None:
        """Load the lightweight message index at integration startup.

        Called once from async_setup_entry. Loads only the index
        (~100 bytes per conversation), not any conversation message data.
        """
        stored = await self._message_index_store.async_load()
        # Validate the loaded shape: the index must be a dict. A corrupt or
        # wrong-shape file is logged and discarded in memory (the on-disk
        # file is left intact for manual recovery) rather than poisoning
        # every later index lookup.
        if stored is None:
            self._message_index = {}
        elif isinstance(stored, dict):
            self._message_index = stored
        else:
            _LOGGER.error(
                "Discarding corrupt message index: expected a dict, got %s "
                "— falling back to empty (on-disk file left intact)",
                type(stored).__name__,
            )
            self._message_index = {}
        _LOGGER.debug(
            "MessageStore index loaded: %d conversations tracked",
            len(self._message_index),
        )

    async def async_unload(self) -> None:
        """Flush all dirty data and cancel timers. Call from async_unload_entry."""
        await self.flush()

    # ── store handle ───────────────────────────────────────────────────────

    def _store_for(self, entity_id: str) -> Store:
        """Lazily create the per-conversation Store handle."""
        store = self._conversation_stores.get(entity_id)
        if store is None:
            store = Store(
                self.hass,
                STORAGE_VERSION,
                STORAGE_KEY_CONVERSATION.format(
                    entry_id=self.config_entry.entry_id,
                    safe_entity_id=_safe_id(entity_id),
                ),
            )
            self._conversation_stores[entity_id] = store
        return store

    async def _ensure_loaded(self, entity_id: str) -> list[dict]:
        """Load a conversation's messages into memory if not already cached."""
        if entity_id in self._loaded_conversations:
            self._conversation_last_access[entity_id] = time.time()
            return self._loaded_conversations[entity_id]

        # Event listeners can hydrate the same conversation concurrently.
        async with self._load_lock:
            if entity_id in self._loaded_conversations:
                self._conversation_last_access[entity_id] = time.time()
                return self._loaded_conversations[entity_id]
            stored = await self._store_for(entity_id).async_load()
            messages: list[dict] = _coerce_message_list(stored, entity_id)
            # One-time backfill on first load — enriches old records that pre-date
            # the rx_log/delivery-status fixes. Persists on next save.
            if messages and _backfill_messages(
                messages, wildcard_global_allowlisted(self.hass)
            ):
                _LOGGER.debug(
                    "Backfilled rx_log/delivery_status on stored records for %s",
                    entity_id,
                )
                self._conversation_dirty.add(entity_id)
                self._schedule_conversation_save(entity_id)
            self._loaded_conversations[entity_id] = messages
            self._conversation_last_access[entity_id] = time.time()
            self._schedule_eviction()
            return messages

    async def _load_for_search(self, entity_id: str) -> list[dict]:
        """Load a conversation for read-only search without caching.

        If the conversation is already cached (user has it open) this
        returns the cached copy. Otherwise it loads from disk and returns
        a transient copy that is NOT stored in ``_loaded_conversations`` —
        preventing search from inflating memory with idle conversations.
        """
        if entity_id in self._loaded_conversations:
            return self._loaded_conversations[entity_id]
        stored = await self._store_for(entity_id).async_load()
        return _coerce_message_list(stored, entity_id)

    # ── public API: writes ─────────────────────────────────────────────────

    async def store_message(self, entity_id: str, message: dict) -> bool:
        """Store a message record for a conversation.

        ``message`` is the dict shape produced by event listeners — the
        store does not validate or normalize fields. Missing fields
        (e.g. ``hop_count``, ``snr`` until PR-A lands) are simply absent.

        Returns False when the message was already stored (a repeat of a
        recent id), True when it was added.
        """
        messages = await self._ensure_loaded(entity_id)

        # Dedup by ID (check recent messages only).
        # After the chronological-insert change below, ``messages[-50:]`` is
        # the newest 50 by timestamp (was: the 50 most-recently-inserted).
        # Improvement: dedup intent was always chronological — a delayed
        # mesh event re-arriving after a more recent event no longer slips
        # past the window simply because it landed at the tail.
        msg_id = message.get("id", "")
        if msg_id and any(m.get("id") == msg_id for m in messages[-50:]):
            return False

        # Bisect-insert by timestamp keeps the list chronological even when
        # a delayed mesh event arrives after a more recent message has
        # already been stored. Cost: O(log n) lookup + O(n) shift; n is
        # bounded by ``max_per_conv`` (default 1000), so total cost is
        # sub-millisecond. The ``last_read`` cursor logic and
        # ``get_messages(limit=N)`` semantics depend on ``messages[-1]``
        # being the chronologically newest message, not the most-recently
        # inserted one.
        bisect.insort(
            messages, message, key=lambda m: m.get("timestamp", "")
        )

        # Enforce per-conversation limit (FIFO trim).
        # ``messages[-max:]`` now keeps the chronologically newest N — the
        # correct behaviour, and an upgrade from the prior insertion-order
        # semantics that could have evicted a recently-arrived but
        # older-by-timestamp message.
        max_per_conv = self.config_entry.options.get(
            OPT_MAX_MESSAGES_PER_CONVERSATION,
            DEFAULT_MAX_MESSAGES_PER_CONVERSATION,
        )
        if len(messages) > max_per_conv:
            messages[:] = messages[-max_per_conv:]

        self._conversation_dirty.add(entity_id)
        self._schedule_conversation_save(entity_id)

        # Update lightweight index. ``messages[-1]`` is now guaranteed to
        # be the chronologically newest message in the buffer, which is
        # what the index is intended to surface.
        newest = messages[-1]
        self._message_index[entity_id] = {
            "message_count": len(messages),
            "last_message_ts": newest.get("timestamp", ""),
            "last_sender": newest.get("sender", ""),
            "last_preview": (newest.get("text", "") or "")[:50],
        }
        self._schedule_index_save()
        return True

    async def async_delete_conversation(self, entity_id: str) -> bool:
        """Delete a conversation's stored messages from memory and disk.

        For a conversation whose source is gone for good, such as a channel
        removed from its radio slot: the next channel put in that slot gets
        the same entity id and must start empty. Returns True when anything
        was stored for it.
        """
        # Hold the load lock so a concurrent first load cannot read the old
        # file back into memory between the in-memory drop and the removal.
        async with self._load_lock:
            timer = self._msg_save_timers.pop(entity_id, None)
            if timer is not None:
                timer.cancel()
            had_messages = (
                entity_id in self._message_index
                or entity_id in self._loaded_conversations
            )
            self._loaded_conversations.pop(entity_id, None)
            self._conversation_dirty.discard(entity_id)
            self._conversation_last_access.pop(entity_id, None)
            if self._message_index.pop(entity_id, None) is not None:
                self._schedule_index_save()
            # Writers check the conversation still exists while holding this
            # lock, so none starts after this point; one already writing
            # finishes first.
            async with self._write_lock:
                await self._store_for(entity_id).async_remove()
            self._conversation_stores.pop(entity_id, None)
        return had_messages

    async def update_message_rx_data(
        self, entity_id: str, message_id: str, rx_log_data: list
    ) -> None:
        """Update rx_log_data on an existing stored message."""
        messages = await self._ensure_loaded(entity_id)
        for m in reversed(messages):  # search newest first
            if m.get("id") == message_id:
                m["rx_log_data"] = rx_log_data
                m["repeater_count"] = len(rx_log_data)
                # Inbound channel-message scope rides in rx_log_data and is
                # usually correlated *after* the message first stored, so
                # re-hoist the top-level field on this late patch — the
                # same place repeater_count is kept correct.
                hoist_flood_scope(m, wildcard_global_allowlisted(self.hass, m.get("entry_id")))
                self._conversation_dirty.add(entity_id)
                self._schedule_conversation_save(entity_id)
                return

    async def update_message_delivery(
        self, entity_id: str, message_id: str, status: str | None, **kwargs: Any
    ) -> None:
        """Update delivery status (and optional extra fields) on a stored message."""
        messages = await self._ensure_loaded(entity_id)
        for m in reversed(messages):
            if m.get("id") == message_id:
                if m.get("collecting") is False and kwargs.get("collecting") is True:
                    return
                if status is not None and (m.get("delivery_status") != "failed" or status == "failed"):
                    m["delivery_status"] = status
                m.update(kwargs)
                if "rx_log_data" in kwargs:
                    m["repeater_count"] = len(kwargs["rx_log_data"] or [])
                    hoist_flood_scope(m, wildcard_global_allowlisted(self.hass, m.get("entry_id")))
                self._conversation_dirty.add(entity_id)
                self._schedule_conversation_save(entity_id)
                return

    async def update_message_delivery_any(
        self, message_id: str, status: str | None, **kwargs: Any
    ) -> str | None:
        """Update delivery status on a message whose entity_id we don't know.

        Pre-PR-B, ``meshcore_delivery_update`` events may not carry an
        ``entity_id``. Scan all known conversations to locate the message
        by id. Returns the entity_id of the conversation we updated, or
        None if no match was found.

        For correctness over speed: walks every conversation in the index
        (using the non-caching ``_load_for_search`` path so we don't hold
        idle conversations in memory). Once located, performs the actual
        update through the cached path so the in-memory copy and the
        eviction timer stay coherent.
        """
        for entity_id in list(self._message_index.keys()):
            messages = await self._load_for_search(entity_id)
            if any(m.get("id") == message_id for m in messages):
                await self.update_message_delivery(
                    entity_id, message_id, status, **kwargs
                )
                return entity_id
        return None

    # ── public API: reads ──────────────────────────────────────────────────

    async def get_messages(
        self,
        entity_id: str,
        limit: int = 50,
        before: str | None = None,
        after: str | None = None,
    ) -> list[dict]:
        """Get messages for a conversation with cursor pagination.

        Args:
            before: Return messages older than this message ID (lazy-load scrollback).
            after: Return messages newer than this message ID (incremental poll).
        """
        messages = await self._ensure_loaded(entity_id)
        if before:
            idx = next(
                (i for i, m in enumerate(messages) if m.get("id") == before),
                len(messages),
            )
            messages = messages[:idx]
        if after:
            idx = next(
                (i for i, m in enumerate(messages) if m.get("id") == after),
                -1,
            )
            if idx >= 0:
                messages = messages[idx + 1:]
            # For 'after' queries return oldest-first (up to limit).
            return messages[:limit]
        return messages[-limit:]

    async def get_messages_around(
        self,
        entity_id: str,
        anchor_id: str,
        before_limit: int = 25,
        after_limit: int = 50,
    ) -> tuple[list[dict], int, bool, bool, bool]:
        """Return a window of messages anchored on ``anchor_id``.

        Used by the panel on conversation open to load a narrow band
        around the persisted
        last-read cursor in a single round-trip — typically 25 older +
        50 newer messages — instead of paging up from the newest 50 to
        find the unread divider.

        The window is computed against the chronologically-sorted store
        list (ordering is kept reliable via ``bisect.insort``).
        Slice semantics:

        - ``start = max(0, anchor_idx - before_limit + 1)`` — anchor
          itself counts as one of the "before" messages so the panel
          can keep the anchor visible at the bottom of the read history.
        - ``end = min(len(all), anchor_idx + after_limit + 1)`` — first
          ``after_limit`` messages strictly newer than the anchor.
        - ``has_more_before`` / ``has_more_after`` — flags telling the
          frontend whether to enable the lazy-load triggers in either
          direction.

        Anchor-not-found path: pruning, manual
        deletion of ``.storage/meshcore_chat.<entity>.json``, or a future
        archive feature could orphan the cursor. We fall back to the
        newest ``(before_limit + after_limit)`` messages with
        ``anchor_found = False`` so the frontend can render a no-divider
        view that's identical to a fresh-install open. The total fallback
        size matches the regular window's max length (75 by default), so
        the panel never has to special-case the wire shape.

        Returns:
            ``(window, anchor_index_in_window, has_more_before,
            has_more_after, anchor_found)``. ``anchor_index_in_window``
            is the position of ``anchor_id`` inside ``window``; on the
            anchor-not-found path it's ``len(window)`` so the divider
            renders at the end of the buffer (which is also the bottom).
        """
        all_msgs = await self._ensure_loaded(entity_id)
        anchor_idx = next(
            (i for i, m in enumerate(all_msgs) if m.get("id") == anchor_id),
            None,
        )
        if anchor_idx is None:
            tail = all_msgs[-(before_limit + after_limit):]
            return (
                tail,
                len(tail),
                len(all_msgs) > len(tail),
                False,
                False,
            )

        start = max(0, anchor_idx - before_limit + 1)
        end = min(len(all_msgs), anchor_idx + after_limit + 1)
        window = all_msgs[start:end]
        return (
            window,
            anchor_idx - start,
            start > 0,
            end < len(all_msgs),
            True,
        )

    async def count_unread_after(
        self, entity_id: str, cursor_id: str | None
    ) -> int:
        """Count inbound messages chronologically newer than ``cursor_id``.

        Used by the cursor-derived unread-badge path. Replaces
        the in-memory ``UnreadTracker._unread`` counter — derives the
        unread count on demand from the persistent cursor + the
        chronologically-sorted store, eliminating the desync class
        where the in-memory counter reset on HA restart while the
        persistent cursor survived.

        ``cursor_id=None`` (fresh-install or never-read conversation)
        returns the count of all inbound messages — which on a fresh
        install is the same as the legacy in-memory counter would have
        produced (zero, since no messages have been stored yet).

        Cursor-not-found path (pruning, manual storage deletion, archive
        feature): returns the count of all inbound messages, matching
        the divider's "no anchor → fall back to count-based" branch in
        ``_renderItemsWithDivider``. Both surfaces stay consistent.

        Outgoing messages do not count — same semantics as the legacy
        ``_unread`` counter, which only incremented on
        ``not record["outgoing"]`` in the message handler.
        """
        messages = await self._ensure_loaded(entity_id)
        if cursor_id is None:
            return sum(1 for m in messages if not m.get("outgoing", False))
        idx = next(
            (i for i, m in enumerate(messages) if m.get("id") == cursor_id),
            None,
        )
        if idx is None:
            # Cursor pruned/orphaned — same fallback as the divider's
            # anchor-not-found path.
            return sum(1 for m in messages if not m.get("outgoing", False))
        return sum(
            1 for m in messages[idx + 1:] if not m.get("outgoing", False)
        )

    async def unread_messages_after(
        self, entity_id: str, cursor_id: str | None
    ) -> list[dict]:
        """The inbound messages ``count_unread_after`` counts, oldest first.

        Same cursor rules as ``count_unread_after`` (no cursor, or a cursor
        that is no longer stored, means every inbound message). The spam
        filter uses this to leave hidden messages out of the unread count.
        """
        messages = await self._ensure_loaded(entity_id)
        start = 0
        if cursor_id is not None:
            idx = next(
                (i for i, m in enumerate(messages) if m.get("id") == cursor_id),
                None,
            )
            if idx is not None:
                start = idx + 1
        return [m for m in messages[start:] if not m.get("outgoing", False)]

    async def conversation_messages(self, entity_id: str) -> list[dict]:
        """Every stored message of a conversation, oldest first (no copy)."""
        return await self._ensure_loaded(entity_id)

    def get_message_index(self) -> dict[str, dict]:
        """Return the lightweight message index (always in memory)."""
        return self._message_index

    async def search(
        self,
        query: str,
        entity_id: str | None = None,
        from_date: str | None = None,
        to_date: str | None = None,
        limit: int = 20,
    ) -> list[dict]:
        """Search stored messages by text or sender name.

        Uses ``_load_for_search`` so conversations loaded solely for search
        are not retained in memory after the call returns.

        ``conversation_name`` is left for the WS handler to resolve from
        HA entity state — the store deliberately doesn't depend on
        ``hass.states`` for free-form name lookups.
        """
        query_lc = query.lower()
        results: list[dict] = []

        entities = (
            [entity_id] if entity_id else list(self._message_index.keys())
        )
        for eid in entities:
            messages = await self._load_for_search(eid)
            for m in reversed(messages):
                ts = m.get("timestamp", "")
                if from_date and ts < from_date:
                    continue
                if to_date and ts > to_date:
                    continue
                if (
                    query_lc in (m.get("text", "") or "").lower()
                    or query_lc in (m.get("sender", "") or "").lower()
                    # A room server post's writer (absent on other messages).
                    or query_lc in (m.get("author") or "").lower()
                ):
                    results.append({**m, "entity_id": eid})
                    if len(results) >= limit:
                        return results
        return results

    # ── save scheduling (debounced) ────────────────────────────────────────

    def _schedule_conversation_save(self, entity_id: str) -> None:
        """Debounce per-conversation store writes."""
        existing = self._msg_save_timers.get(entity_id)
        if existing is not None:
            existing.cancel()
        self._msg_save_timers[entity_id] = self.hass.loop.call_later(
            MESSAGE_STORE_SAVE_DELAY_SECONDS,
            lambda eid=entity_id: self.hass.async_create_task(
                self._save_conversation(eid)
            ),
        )

    async def _save_conversation(self, entity_id: str) -> None:
        """Save a single conversation to disk."""
        self._msg_save_timers.pop(entity_id, None)
        async with self._write_lock:
            if entity_id not in self._loaded_conversations:
                return
            store = self._conversation_stores.get(entity_id)
            if store is None:
                return
            # Clear the unsaved mark before writing, so a message that arrives
            # while the write is under way marks it unsaved again.
            self._conversation_dirty.discard(entity_id)
            self._saving.add(entity_id)
            try:
                await store.async_save(self._loaded_conversations[entity_id])
            except BaseException as ex:
                # Failed or cancelled: mark it unsaved again, unless it was
                # deleted meanwhile and nothing is left to save.
                if entity_id in self._loaded_conversations:
                    self._conversation_dirty.add(entity_id)
                if not isinstance(ex, Exception):
                    raise
                _LOGGER.error("Error saving conversation %s: %s", entity_id, ex)
            finally:
                self._saving.discard(entity_id)

    def _schedule_index_save(self) -> None:
        """Debounce index store writes."""
        if self._index_save_timer is not None:
            self._index_save_timer.cancel()
        self._index_save_timer = self.hass.loop.call_later(
            MESSAGE_STORE_SAVE_DELAY_SECONDS,
            lambda: self.hass.async_create_task(self._save_index()),
        )

    async def _save_index(self) -> None:
        """Save the message index to disk."""
        self._index_save_timer = None
        try:
            await self._message_index_store.async_save(self._message_index)
        except Exception as ex:  # pragma: no cover - defensive
            _LOGGER.error("Error saving message index: %s", ex)

    # ── idle eviction ──────────────────────────────────────────────────────

    def _schedule_eviction(self) -> None:
        """Schedule idle conversation eviction check."""
        if self._eviction_timer is not None:
            self._eviction_timer.cancel()
        self._eviction_timer = self.hass.loop.call_later(
            MESSAGE_STORE_IDLE_EVICTION_SECONDS,
            lambda: self.hass.async_create_task(self._evict_idle()),
        )

    async def _evict_idle(self) -> None:
        """Save and unload conversations not accessed in the eviction window."""
        self._eviction_timer = None
        cutoff = time.time() - MESSAGE_STORE_IDLE_EVICTION_SECONDS
        evicted: list[str] = []
        for entity_id in list(self._loaded_conversations):
            if entity_id in self._saving:
                # Its write may still fail; keep it until that is known.
                continue
            if self._conversation_last_access.get(entity_id, 0) < cutoff:
                saved_list = self._loaded_conversations.get(entity_id)
                if entity_id in self._conversation_dirty:
                    await self._save_conversation(entity_id)
                    # During the save it may have been deleted, started again
                    # or given a new message: keep anything not yet on disk.
                    if (
                        self._loaded_conversations.get(entity_id) is not saved_list
                        or entity_id in self._conversation_dirty
                    ):
                        continue
                self._loaded_conversations.pop(entity_id, None)
                self._conversation_last_access.pop(entity_id, None)
                evicted.append(entity_id)

        if evicted:
            _LOGGER.debug(
                "Evicted %d idle conversation(s) from memory", len(evicted)
            )

        if self._loaded_conversations:
            self._schedule_eviction()

    # ── flush / cleanup ────────────────────────────────────────────────────

    async def flush(self) -> None:
        """Save all dirty conversations and the index to disk.

        Called at integration unload to ensure no data is lost.
        """
        # Cancel pending timers.
        for timer in self._msg_save_timers.values():
            if timer is not None:
                timer.cancel()
        self._msg_save_timers.clear()
        if self._index_save_timer is not None:
            self._index_save_timer.cancel()
            self._index_save_timer = None
        if self._eviction_timer is not None:
            self._eviction_timer.cancel()
            self._eviction_timer = None

        # Save all dirty conversations. Track which saves raise so a failed
        # save keeps its entity_id dirty for the next flush/eviction (passive
        # retry) instead of silently dropping the unsaved data — the previous
        # unconditional clear discarded the dirty flag even when the save
        # never reached disk.
        # A save already being written has cleared its mark; wait for it to
        # finish (and re-mark on failure) before deciding what to save.
        async with self._write_lock:
            pass
        failed: dict[str, str] = {}
        for entity_id in list(self._conversation_dirty):
            async with self._write_lock:
                # Clear the mark before writing, so a message that arrives
                # during the write marks it unsaved again.
                self._conversation_dirty.discard(entity_id)
                if entity_id not in self._loaded_conversations:
                    continue
                store = self._conversation_stores.get(entity_id)
                if store is not None:
                    self._saving.add(entity_id)
                    try:
                        await store.async_save(
                            self._loaded_conversations[entity_id]
                        )
                    except BaseException as ex:
                        if entity_id in self._loaded_conversations:
                            self._conversation_dirty.add(entity_id)
                        if not isinstance(ex, Exception):
                            raise
                        failed[entity_id] = str(ex)
                    finally:
                        self._saving.discard(entity_id)
        # Failures stay marked so the next flush retries them. One aggregated
        # error per flush keeps a permanently-broken store from flooding the
        # log.
        if failed:
            _LOGGER.error(
                "Flush: %d conversation(s) failed to save and remain queued "
                "for the next flush: %s",
                len(failed),
                "; ".join(
                    f"{eid}: {err}" for eid, err in sorted(failed.items())
                ),
            )

        # Save index.
        try:
            await self._message_index_store.async_save(self._message_index)
        except Exception as ex:  # pragma: no cover - defensive
            _LOGGER.error("Error flushing message index: %s", ex)

    async def cleanup_old_messages(self) -> None:
        """Remove messages older than the retention window.

        Called at integration startup; safe to schedule daily. Uses
        transient loading to avoid caching all conversations in memory.
        """
        retention_days = self.config_entry.options.get(
            OPT_MESSAGE_RETENTION_DAYS, DEFAULT_MESSAGE_RETENTION_DAYS
        )
        cutoff = datetime.now() - timedelta(days=retention_days)
        cutoff_iso = cutoff.isoformat()
        total_pruned = 0

        for entity_id in list(self._message_index.keys()):
            # If already cached (user has conversation open), prune in-place.
            if entity_id in self._loaded_conversations:
                messages = self._loaded_conversations[entity_id]
                original_count = len(messages)
                messages[:] = [
                    m for m in messages if m.get("timestamp", "") > cutoff_iso
                ]
                trimmed = original_count - len(messages)
                if trimmed > 0:
                    total_pruned += trimmed
                    self._conversation_dirty.add(entity_id)
                    if messages:
                        self._message_index[entity_id]["message_count"] = len(messages)
                    else:
                        del self._message_index[entity_id]
                continue

            # Not cached — load transiently, prune, save, discard. A corrupt
            # (non-list) store is logged and skipped rather than raising
            # mid-cleanup; a save failure is logged and the index is left
            # untouched so the next run retries.
            index_entry = self._message_index.get(entity_id)
            if index_entry is None:
                # Deleted since the list above was taken; its file may not be
                # removed yet, so do not read it back.
                continue
            store = self._store_for(entity_id)
            stored = await store.async_load()
            messages = _coerce_message_list(stored, entity_id)
            original_count = len(messages)
            messages = [
                m for m in messages if m.get("timestamp", "") > cutoff_iso
            ]
            trimmed = original_count - len(messages)

            if trimmed > 0:
                try:
                    async with self._write_lock:
                        # Deleted (and perhaps started again) or opened while
                        # it was being loaded: the copy read above is out of
                        # date, so do not write it back.
                        if (
                            self._message_index.get(entity_id) is not index_entry
                            or entity_id in self._loaded_conversations
                        ):
                            continue
                        await store.async_save(messages)
                except Exception as ex:
                    _LOGGER.error(
                        "Error saving pruned conversation %s during retention "
                        "cleanup (will retry next run): %s",
                        entity_id,
                        ex,
                    )
                    continue
                total_pruned += trimmed
                # A delete during the save above may have dropped the entry.
                if self._message_index.get(entity_id) is not index_entry:
                    continue
                if messages:
                    index_entry["message_count"] = len(messages)
                else:
                    del self._message_index[entity_id]

        if total_pruned > 0:
            _LOGGER.info(
                "Message retention cleanup: pruned %d messages older than %d days",
                total_pruned,
                retention_days,
            )
