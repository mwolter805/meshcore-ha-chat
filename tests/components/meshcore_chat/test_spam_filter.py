"""Tests for the local spam filter (hide rules).

Covers the pattern guard, rule storage, the radio lookup, every read path
that hides messages (stored messages, search, unread counts, chat order,
the live relay) and the protections against slow patterns.
"""
from __future__ import annotations

import time
from unittest.mock import MagicMock, patch

import pytest
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_USER
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.meshcore_chat import MeshCoreChatRuntimeData, ws_api
from custom_components.meshcore_chat import spam_filter as sf
from custom_components.meshcore_chat.const import DOMAIN, MESHCORE_DOMAIN
from custom_components.meshcore_chat.message_store import MessageStore
from custom_components.meshcore_chat.utils import message_id_for_event

from .test_ws_api import _call_ws, _Connection

RADIO_A = "radio_a"
RADIO_B = "radio_b"
PUB_A = "aaaaaa" + "0" * 58
PUB_B = "bbbbbb" + "0" * 58
CHAN_A = "binary_sensor.meshcore_aaaaaa_ch_0"
CHAN_B = "binary_sensor.meshcore_bbbbbb_ch_0"
SLOW = "(a|aa)+$"
SLOW_TEXT = "a" * 60 + "b"
CLIENT_ID = "https://example.test/"


def _coord(pubkey: str) -> MagicMock:
    coord = MagicMock()
    coord.api = MagicMock()
    coord.pubkey = pubkey
    return coord


@pytest.fixture
def radios(hass: HomeAssistant) -> dict:
    hass.data[MESHCORE_DOMAIN] = {RADIO_A: _coord(PUB_A), RADIO_B: _coord(PUB_B)}
    return hass.data[MESHCORE_DOMAIN]


@pytest.fixture
async def spam(hass: HomeAssistant, radios) -> sf.SpamFilter:
    f = sf.SpamFilter(hass)
    await f.async_load()
    hass.data.setdefault(DOMAIN, {})["spam_filter"] = f
    return f


@pytest.fixture
async def store(hass: HomeAssistant):
    entry = MockConfigEntry(domain=DOMAIN, title="MeshCore Chat", entry_id="01CHAT")
    entry.add_to_hass(hass)
    s = MessageStore(hass, entry)
    await s.async_load_index()
    entry.runtime_data = MeshCoreChatRuntimeData(store=s)
    yield s
    await s.async_unload()


def _m(i: int, text: str, sender: str = "Peer", outgoing: bool = False, **extra) -> dict:
    return {
        "id": f"m{i}",
        "text": text,
        "sender": sender,
        "timestamp": f"2026-12-10T10:{i:02d}:00+00:00",
        "outgoing": outgoing,
        **extra,
    }


async def _fill(store: MessageStore, entity_id: str, messages: list[dict]) -> None:
    for m in messages:
        await store.store_message(entity_id, dict(m))


# ─── the guard ──────────────────────────────────────────────────────


@pytest.mark.parametrize(
    ("pattern", "reason"),
    [
        ("", sf.REASON_EMPTY),
        ("a" * 201, sf.REASON_TOO_LONG),
        ("(?x)a {1 0 0 0 0}", sf.REASON_VERBOSE),
        ("(?iX)spam", sf.REASON_VERBOSE),
        ("a{100000}", sf.REASON_TOO_COMPLEX),
        ("x{9}{9}{9}{9}{9}", sf.REASON_TOO_COMPLEX),
        ("(" * 16 + "a" + ")+" * 16, sf.REASON_TOO_COMPLEX),
        ("a{1,99999999999999}", sf.REASON_TOO_COMPLEX),
    ],
)
def test_guard_refuses_costly_patterns(pattern: str, reason: str) -> None:
    assert sf.pattern_cost(pattern) == (None, reason)


@pytest.mark.parametrize(
    "pattern", ["crypto|airdrop", r"^bot\d+$", "free.*money", "(?i)spam", "a{3}", "x+y+"]
)
def test_guard_accepts_ordinary_patterns(pattern: str) -> None:
    cost, reason = sf.pattern_cost(pattern)
    assert reason is None and cost <= sf.MAX_PATTERN_COST


_REAL_COMPILE = sf.regex.compile
_SAFE_TO_COMPILE = {"spam"}


def _recording_compile() -> MagicMock:
    """A ``regex.compile`` stand-in that records every call.

    It compiles only patterns known to be cheap and refuses everything
    else with ``regex.error``, so a broken guard fails these tests fast
    instead of really compiling a pattern that takes gigabytes.
    """

    def fake(pattern, flags=0):
        if pattern in _SAFE_TO_COMPILE:
            return _REAL_COMPILE(pattern, flags)
        raise sf.regex.error("test stub: not compiled")

    return MagicMock(side_effect=fake)


async def test_refused_pattern_is_never_compiled(hass, spam) -> None:
    """The guard runs before compile, both on save and on load."""
    with patch.object(sf.regex, "compile", _recording_compile()) as spy:
        with pytest.raises(sf.SpamRuleError) as err:
            await spam.async_save_rule(
                RADIO_A, rule_id=None, field="text", pattern="a{10000000}", enabled=True
            )
        assert err.value.reason == sf.REASON_TOO_COMPLEX
        assert spy.call_count == 0

    # Control: with the guard stubbed to accept, the same save reaches the
    # (stub) compile, which records the call and refuses to compile.
    with patch.object(sf, "pattern_cost", return_value=(1, None)):
        with patch.object(sf.regex, "compile", _recording_compile()) as stub:
            with pytest.raises(sf.SpamRuleError) as err:
                await spam.async_save_rule(
                    RADIO_A, rule_id=None, field="text", pattern="a{10000000}", enabled=True
                )
            assert stub.call_count == 1
            assert err.value.reason == sf.REASON_INVALID


async def test_refused_stored_pattern_is_not_compiled_on_load(hass, hass_storage, radios) -> None:
    hass_storage[sf.STORAGE_KEY_SPAM_RULES] = {
        "version": 1,
        "key": sf.STORAGE_KEY_SPAM_RULES,
        "data": {
            RADIO_A: {
                "rules": [
                    {"id": "big", "field": "text", "pattern": "a{10000000}", "enabled": True},
                    {"id": "ok", "field": "text", "pattern": "spam", "enabled": True},
                ]
            }
        },
    }
    f = sf.SpamFilter(hass)
    with patch.object(sf.regex, "compile", _recording_compile()) as spy:
        await f.async_load()
    assert [c.args[0] for c in spy.call_args_list] == ["spam"]
    status = {r["id"]: (r["status"], r["refused_reason"]) for r in f.rules_for(RADIO_A)}
    assert status == {"big": ("refused", sf.REASON_TOO_COMPLEX), "ok": ("active", None)}


async def test_total_cost_and_rule_count_are_capped(hass, spam) -> None:
    # 1,000 (from {999}) x 45 characters = 45,000: allowed alone, and
    # five of them fit under the 250,000 total but a sixth does not.
    pattern = "x{999}" + "y" * 39
    assert sf.pattern_cost(pattern) == (45_000, None)
    saved = 0
    with pytest.raises(sf.SpamRuleError) as err:
        for _ in range(10):
            await spam.async_save_rule(
                RADIO_A, rule_id=None, field="text", pattern=pattern, enabled=True
            )
            saved += 1
    assert err.value.reason == sf.REASON_TOTAL_TOO_COMPLEX
    assert saved == 5
    # A switched-off rule does not count toward the total.
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern=pattern, enabled=False)

    for _ in range(sf.MAX_RULES - len(spam.rules_for(RADIO_A))):
        await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="z", enabled=True)
    with pytest.raises(sf.SpamRuleError) as err:
        await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="z", enabled=True)
    assert err.value.reason == "too_many_rules"


# ─── rules: storage, radios, show-again ─────────────────────────────


async def test_rules_survive_a_restart(hass, spam, store) -> None:
    await _fill(store, CHAN_A, [_m(1, "buy crypto now"), _m(2, "hello")])
    rule = await spam.async_save_rule(
        RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True
    )
    await hass.async_block_till_done()

    reloaded = sf.SpamFilter(hass)
    await reloaded.async_load()
    assert [r["id"] for r in reloaded.rules_for(RADIO_A)] == [rule["id"]]
    msgs = await store.conversation_messages(CHAN_A)
    assert await reloaded.async_hidden_ids(CHAN_A, msgs) == {"m1"}


async def test_rules_apply_only_to_their_radio(hass, spam, store) -> None:
    await _fill(store, CHAN_A, [_m(1, "buy crypto now")])
    await _fill(store, CHAN_B, [_m(1, "buy crypto now")])
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True)
    assert await spam.async_hidden_ids(CHAN_A, await store.conversation_messages(CHAN_A)) == {"m1"}
    assert await spam.async_hidden_ids(CHAN_B, await store.conversation_messages(CHAN_B)) == set()
    assert spam.rules_for(RADIO_B) == []


async def test_radio_lookup_uses_the_registry_first(hass, spam) -> None:
    """A renamed entity id still finds its radio through the registry."""
    entry_b = MockConfigEntry(domain=MESHCORE_DOMAIN, entry_id=RADIO_B)
    entry_b.add_to_hass(hass)
    reg = er.async_get(hass)
    made = reg.async_get_or_create(
        "binary_sensor", MESHCORE_DOMAIN, "uid-b-ch0", config_entry=entry_b
    )
    # Renamed so that its id carries radio A's key prefix.
    renamed = "binary_sensor.meshcore_aaaaaa_renamed"
    reg.async_update_entity(made.entity_id, new_entity_id=renamed)
    assert spam.radio_for_entity(renamed) == RADIO_B
    # Not in the registry: the key prefix in the id decides.
    assert spam.radio_for_entity("binary_sensor.meshcore_aaaaaa_other") == RADIO_A
    assert spam.radio_for_entity("binary_sensor.meshcore_cccccc_other") is None


async def test_radio_lookup_refuses_a_shared_prefix(hass, radios) -> None:
    radios[RADIO_B].pubkey = PUB_A
    f = sf.SpamFilter(hass)
    assert f.radio_for_entity(CHAN_A) is None


async def test_switching_off_or_deleting_a_rule_shows_messages_again(hass, spam, store) -> None:
    await _fill(store, CHAN_A, [_m(1, "buy crypto now"), _m(2, "hi")])
    msgs = await store.conversation_messages(CHAN_A)
    rule = await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="CRYPTO", enabled=True)
    assert await spam.async_hidden_ids(CHAN_A, msgs) == {"m1"}  # ignores case
    await spam.async_save_rule(RADIO_A, rule_id=rule["id"], field="text", pattern="CRYPTO", enabled=False)
    assert await spam.async_hidden_ids(CHAN_A, msgs) == set()
    await spam.async_save_rule(RADIO_A, rule_id=rule["id"], field="text", pattern="CRYPTO", enabled=True)
    assert await spam.async_hidden_ids(CHAN_A, msgs) == {"m1"}
    assert await spam.async_delete_rule(RADIO_A, rule["id"]) is True
    assert await spam.async_hidden_ids(CHAN_A, msgs) == set()
    # Stored messages were never changed.
    assert all("hidden" not in m for m in msgs)


async def test_sender_rule_and_own_messages(hass, spam, store) -> None:
    await _fill(
        store,
        CHAN_A,
        [
            _m(1, "hi", sender="Spammer (x)"),
            _m(2, "hi", sender="Spammer (x) two"),
            _m(3, "room post", sender="Room", author="Spammer (x)"),
            _m(4, "hi", sender="Spammer (x)", outgoing=True),
        ],
    )
    await spam.async_save_rule(
        RADIO_A, rule_id=None, field="sender",
        pattern=sf.exact_sender_pattern("Spammer (x)"), enabled=True,
    )
    hidden = await spam.async_hidden_ids(CHAN_A, await store.conversation_messages(CHAN_A))
    assert hidden == {"m1", "m3"}


# ─── slow patterns ──────────────────────────────────────────────────


async def test_slow_rule_is_paused_after_three_timeouts(hass, spam, store) -> None:
    await _fill(store, CHAN_A, [_m(1, SLOW_TEXT), _m(2, "fine")])
    msgs = await store.conversation_messages(CHAN_A)
    rule = await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern=SLOW, enabled=True)
    events = []
    hass.bus.async_listen(sf.EVENT_SPAM_RULES_UPDATED, lambda e: events.append(e.data))

    for attempt in range(sf.TIMEOUTS_TO_PAUSE):
        start = time.monotonic()
        hidden = await spam.async_hidden_ids(CHAN_A, msgs)
        assert time.monotonic() - start < sf.BATCH_BUDGET + 0.1
        assert hidden == set()  # timed out: shown, not remembered
        status = spam.rules_for(RADIO_A)[0]["status"]
        assert status == ("paused" if attempt == sf.TIMEOUTS_TO_PAUSE - 1 else "active")
    await hass.async_block_till_done()
    assert events == [{"entry_id": RADIO_A}]
    paused = spam.rules_for(RADIO_A)[0]
    assert paused["paused"] is True and paused["paused_at"]

    # Saving again (an administrator action) clears the pause.
    again = await spam.async_save_rule(RADIO_A, rule_id=rule["id"], field="text", pattern=SLOW, enabled=True)
    assert again["status"] == "active" and again["paused_at"] is None


async def test_old_strikes_wear_off(hass, spam) -> None:
    """Strikes spread wider than the window never pause a rule."""
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern=SLOW, enabled=True)
    rule_id = spam.rules_for(RADIO_A)[0]["id"]
    for i in range(sf.TIMEOUTS_TO_PAUSE + 2):
        data = {"entity_id": CHAN_A, "message": SLOW_TEXT, "sender_name": "P", "timestamp": f"w{i}"}
        spam.hidden_for_event(data)
        # Age every recorded strike past the window, as if days went by.
        key = (RADIO_A, rule_id)
        spam._timeouts[key] = [t - sf.STRIKE_WINDOW - 1 for t in spam._timeouts[key]]
    assert int(spam.stats["rule_timeouts"]) == sf.TIMEOUTS_TO_PAUSE + 2
    assert spam.rules_for(RADIO_A)[0]["status"] == "active"


async def test_batch_check_of_a_slow_rule_does_not_hold_the_event_loop(hass, spam, store) -> None:
    """The batch runs in a worker thread that lets go of the GIL while matching."""
    import asyncio

    slow_rules = ["(a|aa)+$", "(aa|a)+$", "(a|aa)+z?$", "(a|aa|aaa)+$"]
    for pattern in slow_rules:
        await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern=pattern, enabled=True)
    msgs = [_m(i, SLOW_TEXT) for i in range(1, 4)]
    gaps: list[float] = []

    async def ticker(stop: asyncio.Event) -> None:
        last = time.monotonic()
        while not stop.is_set():
            await asyncio.sleep(0.001)
            now = time.monotonic()
            gaps.append(now - last)
            last = now

    stop = asyncio.Event()
    task = asyncio.ensure_future(ticker(stop))
    await asyncio.sleep(0.005)
    await spam.async_hidden_ids(CHAN_A, msgs)
    stop.set()
    await task
    # Four 20 ms timeouts ran; none of them held the loop for its length.
    assert int(spam.stats["rule_timeouts"]) == len(slow_rules)
    assert max(gaps) < 0.015

    # Control: the same batch without letting go of the GIL holds the loop.
    real = sf._check_items
    gaps.clear()
    stop = asyncio.Event()
    task = asyncio.ensure_future(ticker(stop))
    await asyncio.sleep(0.005)
    with patch.object(
        sf, "_check_items", lambda rules, items, deadline, _c: real(rules, items, deadline, False)
    ):
        await spam.async_hidden_ids(CHAN_A, [_m(i, SLOW_TEXT) for i in range(5, 8)])
    stop.set()
    await task
    assert max(gaps) >= 0.015


async def test_live_check_runs_once_per_message_across_subscriptions(
    hass, spam, hass_ws_client
) -> None:
    """Six relay subscriptions, one slow rule: the loop is held about once."""
    ws_api.async_register_ws_commands(hass)
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern=SLOW, enabled=True)
    clients = [await _client(hass, hass_ws_client, admin=i == 0) for i in range(6)]
    for c in clients:
        await c.send_json({"id": 1, "type": "meshcore_chat/subscribe_events", "events": ["meshcore_message"]})
        assert (await c.receive_json())["success"] is True

    calls = []
    real = sf._check_items

    def counting(*args):
        calls.append(1)
        return real(*args)

    with patch.object(sf, "_check_items", side_effect=counting):
        start = time.monotonic()
        hass.bus.async_fire(
            "meshcore_message",
            {"entity_id": CHAN_A, "message": SLOW_TEXT, "sender_name": "P", "timestamp": "t1"},
        )
        held = time.monotonic() - start
    assert len(calls) == 1
    assert held < 0.035  # one 20 ms check, plus slack for a slow test machine
    for c in clients:
        data = (await c.receive_json())["event"]["data"]
        assert "hidden" not in data


async def test_live_messages_alone_pause_a_slow_rule(hass, spam) -> None:
    """A live check starts with just under the full limit; it still strikes."""
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern=SLOW, enabled=True)
    for i in range(sf.TIMEOUTS_TO_PAUSE):
        assert spam.rules_for(RADIO_A)[0]["status"] == "active"
        data = {"entity_id": CHAN_A, "message": SLOW_TEXT, "sender_name": "P", "timestamp": f"t{i}"}
        assert spam.hidden_for_event(data) is False
    assert spam.rules_for(RADIO_A)[0]["status"] == "paused"
    assert int(spam.stats["rule_timeouts"]) == sf.TIMEOUTS_TO_PAUSE


async def test_batch_checks_newest_messages_first(hass, spam) -> None:
    """If the total limit runs out, the older messages are the unchecked ones."""
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True)
    seen: list[list[str]] = []
    real = sf._check_items

    def recording(rules, items, deadline, concurrent):
        seen.append([i[0] for i in items])
        return real(rules, items, deadline, concurrent)

    with patch.object(sf, "_check_items", recording):
        await spam.async_hidden_ids(CHAN_A, [_m(i, "hello") for i in range(1, 6)])
    assert seen == [["m5", "m4", "m3", "m2", "m1"]]


async def test_live_check_without_the_shared_answer_would_hold_the_loop(hass, spam) -> None:
    """Control for the test above: without the cache each subscriber pays."""
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern=SLOW, enabled=True)
    data = {"entity_id": CHAN_A, "message": SLOW_TEXT, "sender_name": "P", "timestamp": "t1"}
    with patch.object(sf, "_LIVE_CACHE_SIZE", 0):
        start = time.monotonic()
        for _ in range(2):
            spam.hidden_for_event(data)
        assert time.monotonic() - start >= 2 * sf.LIVE_BUDGET * 0.9


# ─── read paths ─────────────────────────────────────────────────────


async def test_stored_messages_are_sent_as_marked_copies(hass, spam, store) -> None:
    await _fill(store, CHAN_A, [_m(1, "crypto"), _m(2, "hi"), _m(3, "crypto", outgoing=True)])
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True)
    conn = _Connection()
    await _call_ws(ws_api.ws_get_stored_messages, hass, conn, {"id": 1, "entity_id": CHAN_A, "limit": 50})
    result = conn.results[0][1]
    assert [(m["id"], m.get("hidden", False)) for m in result["messages"]] == [
        ("m1", True), ("m2", False), ("m3", False)
    ]
    assert result["hidden_count"] == 1
    assert all("hidden" not in m for m in await store.conversation_messages(CHAN_A))

    await _call_ws(
        ws_api.ws_get_messages_around, hass, conn,
        {"id": 2, "entity_id": CHAN_A, "anchor_id": "m2", "before_limit": 5, "after_limit": 5},
    )
    around = conn.results[1][1]
    assert around["hidden_count"] == 1
    assert [m["id"] for m in around["messages"] if m.get("hidden")] == ["m1"]

    await _call_ws(ws_api.ws_check_hidden, hass, conn, {"id": 3, "entity_id": CHAN_A, "ids": ["m1", "m2", "zz"]})
    assert conn.results[2][1] == {"hidden": ["m1"], "hidden_count": 1}


async def test_search_leaves_hidden_out_unless_asked(hass, spam, store) -> None:
    await _fill(store, CHAN_A, [_m(1, "crypto hello"), _m(2, "plain hello")])
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True)
    conn = _Connection()
    await _call_ws(ws_api.ws_search_stored_messages, hass, conn, {"id": 1, "query": "hello"})
    assert [r["id"] for r in conn.results[0][1]["results"]] == ["m2"]
    await _call_ws(
        ws_api.ws_search_stored_messages, hass, conn,
        {"id": 2, "query": "hello", "include_hidden": True},
    )
    got = {r["id"]: r.get("hidden", False) for r in conn.results[1][1]["results"]}
    assert got == {"m1": True, "m2": False}


async def test_hidden_messages_are_not_unread_and_do_not_move_a_chat_up(hass, spam, store) -> None:
    tracker = MagicMock()
    tracker.get_all_last_read = MagicMock(return_value={})
    hass.data[DOMAIN]["unread_tracker"] = tracker
    await _fill(store, CHAN_A, [_m(1, "hi"), _m(2, "crypto"), _m(3, "crypto")])
    conn = _Connection()
    await _call_ws(ws_api.ws_get_unread_counts, hass, conn, {"id": 1})
    before = conn.results[0][1]
    assert before["unread"][CHAN_A] == 3
    assert before["last_message_at"][CHAN_A] == "2026-12-10T10:03:00+00:00"

    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True)
    await _call_ws(ws_api.ws_get_unread_counts, hass, conn, {"id": 2})
    after = conn.results[1][1]
    assert after["unread"][CHAN_A] == 1
    assert after["last_message_at"][CHAN_A] == "2026-12-10T10:01:00+00:00"


async def test_new_message_unread_event_leaves_hidden_out(hass, spam, store) -> None:
    from custom_components.meshcore_chat import _make_message_handler

    tracker = MagicMock()
    tracker.get_last_read = MagicMock(return_value=None)
    hass.data[DOMAIN]["unread_tracker"] = tracker
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True)
    events = []
    hass.bus.async_listen("meshcore_unread_updated", lambda e: events.append(dict(e.data)))
    handler = _make_message_handler(hass, "01CHAT")

    class _E:
        def __init__(self, data):
            self.data = data

    await handler(_E({"entity_id": CHAN_A, "message": "hi", "sender_name": "P", "timestamp": "t1"}))
    await handler(_E({"entity_id": CHAN_A, "message": "crypto", "sender_name": "P", "timestamp": "t2"}))
    await hass.async_block_till_done()
    assert [e["unread_count"] for e in events] == [1, 1]


async def test_relay_marks_hidden_live_messages_without_an_id(hass, spam, hass_ws_client) -> None:
    """Two id-less events: the shared answer is keyed on the stored id."""
    ws_api.async_register_ws_commands(hass)
    await spam.async_save_rule(RADIO_A, rule_id=None, field="text", pattern="crypto", enabled=True)
    client = await _client(hass, hass_ws_client, admin=False)
    await client.send_json({"id": 1, "type": "meshcore_chat/subscribe_events", "events": ["meshcore_message"]})
    assert (await client.receive_json())["success"] is True
    spam_event = {"entity_id": CHAN_A, "message": "crypto", "sender_name": "P", "timestamp": "t1"}
    ham_event = {"entity_id": CHAN_A, "message": "hello", "sender_name": "P", "timestamp": "t1"}
    assert message_id_for_event(spam_event) != message_id_for_event(ham_event)
    hass.bus.async_fire("meshcore_message", spam_event)
    hass.bus.async_fire("meshcore_message", ham_event)
    first = (await client.receive_json())["event"]["data"]
    second = (await client.receive_json())["event"]["data"]
    assert first.get("hidden") is True
    assert "hidden" not in second

    # Control: a key that is the same for every id-less event (as a bare
    # explicit-id lookup would give) passes the first answer to the second.
    with patch.object(sf, "message_id_for_event", lambda data: None):
        spam_event2 = {**spam_event, "timestamp": "t2"}
        ham_event2 = {**ham_event, "timestamp": "t2"}
        assert spam.hidden_for_event(spam_event2) is True
        assert spam.hidden_for_event(ham_event2) is True


# ─── commands: administrators only, old block commands gone ─────────


async def _client(hass: HomeAssistant, hass_ws_client, *, admin: bool):
    user = await hass.auth.async_create_user(
        "admin" if admin else "plain",
        group_ids=[GROUP_ID_ADMIN if admin else GROUP_ID_USER],
    )
    refresh = await hass.auth.async_create_refresh_token(user, CLIENT_ID)
    return await hass_ws_client(hass, hass.auth.async_create_access_token(refresh))


async def test_only_administrators_change_rules(hass, spam, hass_ws_client) -> None:
    ws_api.async_register_ws_commands(hass)
    plain = await _client(hass, hass_ws_client, admin=False)
    admin = await _client(hass, hass_ws_client, admin=True)
    save = {"type": "meshcore_chat/save_spam_rule", "entry_id": RADIO_A, "pattern": "spam"}

    await plain.send_json({"id": 1, **save})
    denied = await plain.receive_json()
    assert denied["success"] is False and denied["error"]["code"] == "unauthorized"

    await admin.send_json({"id": 1, **save})
    saved = await admin.receive_json()
    assert saved["success"] is True
    rule_id = saved["result"]["rule"]["id"]

    await plain.send_json({"id": 2, "type": "meshcore_chat/get_spam_rules", "entry_id": RADIO_A})
    listed = await plain.receive_json()
    assert [r["id"] for r in listed["result"]["rules"]] == [rule_id]

    await plain.send_json({"id": 3, "type": "meshcore_chat/delete_spam_rule", "entry_id": RADIO_A, "rule_id": rule_id})
    assert (await plain.receive_json())["error"]["code"] == "unauthorized"

    await admin.send_json(
        {"id": 2, "type": "meshcore_chat/save_spam_rule", "entry_id": RADIO_A, "exact_sender": "Bob (x)"}
    )
    by_sender = (await admin.receive_json())["result"]["rule"]
    assert by_sender["field"] == "sender" and by_sender["pattern"] == r"^Bob \(x\)$"

    await admin.send_json({"id": 3, "type": "meshcore_chat/save_spam_rule", "entry_id": RADIO_A, "pattern": "a{9999999}"})
    refused = await admin.receive_json()
    assert refused["success"] is False and "repeats too much" in refused["error"]["message"]

    await admin.send_json({"id": 4, "type": "meshcore_chat/delete_spam_rule", "entry_id": RADIO_A, "rule_id": rule_id})
    assert (await admin.receive_json())["success"] is True


async def test_unused_block_commands_are_gone(hass, hass_ws_client) -> None:
    ws_api.async_register_ws_commands(hass)
    handlers = hass.data["websocket_api"]
    assert "meshcore_chat/get_spam_rules" in handlers
    assert "meshcore_chat/get_blocked_contacts" not in handlers
    assert "meshcore_chat/set_contact_blocked" not in handlers


def test_message_id_for_event_matches_the_stored_id() -> None:
    import hashlib

    assert message_id_for_event({"id": "x", "send_id": "y"}) == "x"
    data = {"timestamp": "t", "sender_name": "Bob", "message": "hi"}
    assert message_id_for_event(data) == hashlib.sha256(b"t|Bob|hi").hexdigest()[:12]
