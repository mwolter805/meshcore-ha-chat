"""Tests for ``meshcore_chat/subscribe_events``, the live event relay.

The relay passes a fixed list of events to every signed-in user, because
Home Assistant's own ``subscribe_events`` refuses ``meshcore_*`` events for
anyone who is not an administrator. These tests use Home Assistant's real
websocket stack with an administrator and a non-administrator.
"""
from __future__ import annotations

import re
from pathlib import Path

import pytest
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_USER
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry  # noqa: F401

from custom_components.meshcore_chat import ws_api

CLIENT_ID = "https://example.test/"
REPO_ROOT = Path(__file__).resolve().parents[3]
STORE_TS = REPO_ROOT / "frontend" / "src" / "chat" / "message-store.ts"

SUBSCRIBE = "meshcore_chat/subscribe_events"


async def _client(hass: HomeAssistant, hass_ws_client, *, admin: bool):
    user = await hass.auth.async_create_user(
        "admin" if admin else "plain",
        group_ids=[GROUP_ID_ADMIN if admin else GROUP_ID_USER],
    )
    refresh = await hass.auth.async_create_refresh_token(user, CLIENT_ID)
    access = hass.auth.async_create_access_token(refresh)
    return await hass_ws_client(hass, access)


@pytest.fixture
async def relay_hass(hass: HomeAssistant, hass_ws_client):
    """Home Assistant with the websocket API up and Chat's commands registered."""
    ws_api.async_register_ws_commands(hass)
    return hass


async def _subscribe(client, events, msg_id=1, **filters):
    await client.send_json({"id": msg_id, "type": SUBSCRIBE, "events": events, **filters})
    return await client.receive_json()


def _count(hass: HomeAssistant, event_type: str) -> int:
    return hass.bus.async_listeners().get(event_type, 0)


# ─── open to every signed-in user ────────────────────────────────────


async def test_non_admin_cannot_use_homeassistants_own_event_feed(
    relay_hass, hass_ws_client
):
    """Control: the problem the relay solves."""
    client = await _client(relay_hass, hass_ws_client, admin=False)
    await client.send_json(
        {"id": 1, "type": "subscribe_events", "event_type": "meshcore_message"}
    )
    reply = await client.receive_json()
    assert reply["success"] is False
    assert reply["error"]["code"] == "unauthorized"


async def test_non_admin_receives_live_messages_through_the_relay(
    relay_hass, hass_ws_client
):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    reply = await _subscribe(client, ["meshcore_message"])
    assert reply["success"] is True

    relay_hass.bus.async_fire(
        "meshcore_message",
        {
            "entity_id": "binary_sensor.chan_0",
            "entry_id": "e1",
            "sender_name": "Peer",
            "message": "hello",
            "timestamp": "2026-10-30T12:00:00Z",
            "device_id": "private-device-id",
            "contact_public_key": "ffff" * 16,
            "rssi": -80,
            "something_unlisted": "x",
        },
    )
    event = await client.receive_json()
    assert event["type"] == "event"
    payload = event["event"]
    assert payload["event_type"] == "meshcore_message"
    assert payload["data"] == {
        "entity_id": "binary_sensor.chan_0",
        "entry_id": "e1",
        "sender_name": "Peer",
        "message": "hello",
        "timestamp": "2026-10-30T12:00:00Z",
    }


async def test_a_direct_messages_hop_count_reaches_the_panel(relay_hass, hass_ws_client):
    """A direct message carries its hop count only at the top level; the
    panel shows it on the message line, so the relay must pass it on."""
    client = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(client, ["meshcore_message"])
    relay_hass.bus.async_fire(
        "meshcore_message",
        {
            "entity_id": "binary_sensor.peer_messages",
            "sender_name": "Peer",
            "message": "hi",
            "timestamp": "2026-10-30T12:00:00Z",
            "message_type": "direct",
            "hop_count": 3,
            "snr": 7.5,
        },
    )
    payload = (await client.receive_json())["event"]
    assert payload["data"] == {
        "entity_id": "binary_sensor.peer_messages",
        "sender_name": "Peer",
        "message": "hi",
        "timestamp": "2026-10-30T12:00:00Z",
        "message_type": "direct",
        "hop_count": 3,
    }


async def test_delivery_updates_carry_only_listed_fields(relay_hass, hass_ws_client):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(client, ["meshcore_delivery_update"])
    relay_hass.bus.async_fire(
        "meshcore_delivery_update",
        {
            "entity_id": "binary_sensor.chan_0",
            "send_id": "s1",
            "repeater_count": 2,
            "progressive": False,
            "device_id": "private-device-id",
        },
    )
    payload = (await client.receive_json())["event"]
    assert payload["data"] == {
        "entity_id": "binary_sensor.chan_0",
        "send_id": "s1",
        "repeater_count": 2,
        "progressive": False,
    }


# ─── the send-failed notice ──────────────────────────────────────────


async def _failed_payload(hass, client, admin_data):
    hass.bus.async_fire("meshcore_message_send_failed", admin_data)
    return (await client.receive_json())["event"]["data"]


async def test_send_failed_detail_goes_to_administrators_only(
    relay_hass, hass_ws_client
):
    admin = await _client(relay_hass, hass_ws_client, admin=True)
    plain = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(admin, ["meshcore_message_send_failed"])
    await _subscribe(plain, ["meshcore_message_send_failed"])
    data = {
        "reason": "send_failed",
        "message_type": "channel",
        "channel_idx": 0,
        "timestamp": 1,
        "entry_id": "e1",
        "device_id": "private-device-id",
        "detail": "Traceback: boom",
    }
    relay_hass.bus.async_fire("meshcore_message_send_failed", data)
    admin_data = (await admin.receive_json())["event"]["data"]
    plain_data = (await plain.receive_json())["event"]["data"]
    assert admin_data["detail"] == "Traceback: boom"
    assert "detail" not in plain_data
    for got in (admin_data, plain_data):
        assert "device_id" not in got
        assert got["reason"] == "send_failed"
        assert got["channel_idx"] == 0


async def test_rejected_detail_is_passed_only_when_short_and_plain(
    relay_hass, hass_ws_client
):
    plain = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(plain, ["meshcore_message_send_failed"])
    base = {"reason": "rejected", "message_type": "direct", "target": "public key 'ab'"}
    short = await _failed_payload(relay_hass, plain, {**base, "detail": "busy"})
    assert short["detail"] == "busy"
    long_ = await _failed_payload(relay_hass, plain, {**base, "detail": "x" * 200})
    assert "detail" not in long_
    control = await _failed_payload(relay_hass, plain, {**base, "detail": "a\nb"})
    assert "detail" not in control


# ─── the result comes before any event; filters; bad input ───────────


async def test_result_is_sent_before_any_event(relay_hass, hass_ws_client):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    await client.send_json({"id": 1, "type": SUBSCRIBE, "events": ["meshcore_message"]})
    # The event is fired right after the subscribe is sent; the reply to
    # the subscribe must still be the first frame.
    relay_hass.bus.async_fire("meshcore_message", {"entity_id": "x", "message": "m"})
    first = await client.receive_json()
    assert first["type"] == "result"
    assert first["success"] is True


async def test_filters_by_entry_and_conversation(relay_hass, hass_ws_client):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(
        client, ["meshcore_message"], entry_id="e1", entity_id="binary_sensor.chan_0"
    )
    fire = relay_hass.bus.async_fire
    fire("meshcore_message", {"entry_id": "e2", "entity_id": "binary_sensor.chan_0", "message": "other entry"})
    fire("meshcore_message", {"entry_id": "e1", "entity_id": "binary_sensor.chan_1", "message": "other conversation"})
    fire("meshcore_message", {"entry_id": "e1", "entity_id": "binary_sensor.chan_0", "message": "wanted"})
    got = (await client.receive_json())["event"]["data"]
    assert got["message"] == "wanted"


async def test_unknown_entry_is_not_an_error_and_matches_nothing(
    relay_hass, hass_ws_client
):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    reply = await _subscribe(client, ["meshcore_message"], entry_id="no-such-entry")
    assert reply["success"] is True
    relay_hass.bus.async_fire("meshcore_message", {"entry_id": "e1", "message": "x"})
    relay_hass.bus.async_fire("meshcore_message_send_failed", {"reason": "x"})
    await relay_hass.async_block_till_done()
    await client.send_json({"id": 2, "type": "ping"})
    assert (await client.receive_json())["type"] == "pong"


async def test_unknown_event_type_and_empty_list_are_refused(
    relay_hass, hass_ws_client
):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    for msg_id, events in enumerate(
        (["state_changed"], ["meshcore_message", "homeassistant_stop"], []), start=5
    ):
        reply = await _subscribe(client, events, msg_id=msg_id)
        assert reply["success"] is False
        assert reply["error"]["code"] == "invalid_format"


async def test_events_arrive_in_the_order_they_were_fired(relay_hass, hass_ws_client):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(client, ["meshcore_message"])
    for i in range(10):
        relay_hass.bus.async_fire("meshcore_message", {"entity_id": "x", "message": str(i)})
    got = [(await client.receive_json())["event"]["data"]["message"] for _ in range(10)]
    assert got == [str(i) for i in range(10)]


# ─── subscription lifecycle ──────────────────────────────────────────


async def test_unsubscribe_removes_the_listeners(relay_hass, hass_ws_client):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    before = _count(relay_hass, "meshcore_message")
    await _subscribe(client, ["meshcore_message", "meshcore_message", "meshcore_delivery_update"])
    assert _count(relay_hass, "meshcore_message") == before + 1  # duplicates are folded
    await client.send_json({"id": 2, "type": "unsubscribe_events", "subscription": 1})
    assert (await client.receive_json())["success"] is True
    assert _count(relay_hass, "meshcore_message") == before


async def test_closing_the_connection_removes_the_listeners(relay_hass, hass_ws_client):
    client = await _client(relay_hass, hass_ws_client, admin=False)
    before = _count(relay_hass, "meshcore_message_send_failed")
    await _subscribe(client, ["meshcore_message_send_failed"])
    assert _count(relay_hass, "meshcore_message_send_failed") == before + 1
    await client.close()
    await relay_hass.async_block_till_done()
    assert _count(relay_hass, "meshcore_message_send_failed") == before


async def test_reconnecting_leaves_exactly_one_subscription(relay_hass, hass_ws_client):
    """A panel that reconnects subscribes again on a new connection.

    The old connection's listener must be gone, so one event reaches the new
    connection once.
    """
    before = _count(relay_hass, "meshcore_message")
    first = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(first, ["meshcore_message"])
    await first.close()
    await relay_hass.async_block_till_done()
    second = await _client(relay_hass, hass_ws_client, admin=False)
    await _subscribe(second, ["meshcore_message"])
    assert _count(relay_hass, "meshcore_message") == before + 1
    relay_hass.bus.async_fire("meshcore_message", {"entity_id": "x", "message": "once"})
    assert (await second.receive_json())["event"]["data"]["message"] == "once"
    await second.send_json({"id": 9, "type": "ping"})
    assert (await second.receive_json())["type"] == "pong"  # no duplicate event


# ─── the whitelist covers what the panel reads ───────────────────────


def _panel_fields(function_name: str, next_name: str) -> set[str]:
    source = STORE_TS.read_text()
    start = source.index(f"private {function_name}(")
    end = source.index(next_name, start)
    body = source[start:end]
    return set(re.findall(r"eventData\.(\w+)", body)) | set(
        re.findall(r"eventData\[['\"](\w+)['\"]\]", body)
    )


def test_message_whitelist_covers_every_field_the_panel_reads():
    read = _panel_fields("_handleRealtimeMessage", "private _debouncedFetch")
    assert read, "found no field reads: the panel source layout changed"
    # ``hidden`` is not copied from the event: the relay adds it itself
    # when a spam rule hides the message (see test_spam_filter.py).
    allowed = ws_api._RELAY_EVENT_FIELDS["meshcore_message"] | {"hidden"}
    assert "hidden" not in ws_api._RELAY_EVENT_FIELDS["meshcore_message"]
    assert read <= allowed, f"panel reads fields the relay drops: {sorted(read - allowed)}"


def test_delivery_whitelist_covers_every_field_the_panel_reads():
    read = _panel_fields("_handleDeliveryUpdate", "\n  /**")
    assert read, "found no field reads: the panel source layout changed"
    allowed = ws_api._RELAY_EVENT_FIELDS["meshcore_delivery_update"]
    assert read <= allowed, f"panel reads fields the relay drops: {sorted(read - allowed)}"


def test_the_relay_never_forwards_device_ids_or_keys():
    for fields in ws_api._RELAY_EVENT_FIELDS.values():
        assert not {"device_id", "contact_public_key", "rssi", "public_key"} & fields
