"""Tests for conversation bells and phone notifications.

The notifier is driven with real ``meshcore_message`` payload shapes from
the parent integration. A fake ``notify.mobile_app_*`` action records what
would reach a phone. The websocket commands run through Home Assistant's
real websocket stack with real users.
"""
from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest
from homeassistant.auth.const import GROUP_ID_USER
from homeassistant.const import EVENT_HOMEASSISTANT_FINAL_WRITE
from homeassistant.core import HomeAssistant, ServiceCall
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.meshcore_chat import (
    MeshCoreChatRuntimeData,
    _make_message_handler,
    ws_api,
)
from custom_components.meshcore_chat import notifications as nt
from custom_components.meshcore_chat.const import DOMAIN, MESHCORE_DOMAIN
from custom_components.meshcore_chat.spam_filter import SpamFilter

RADIO = "radio_a"
OTHER_RADIO = "radio_b"
PREFIX = "a1b2c3d4e5f6"
CLIENT_ID = "https://example.test/"


def _dm(text="hello", **extra) -> dict:
    data = {
        "entry_id": RADIO,
        "entity_id": f"binary_sensor.meshcore_aaaaaa_{PREFIX}_messages",
        "message_type": "direct",
        "pubkey_prefix": PREFIX,
        "sender_name": "Alice",
        "message": text,
        "timestamp": "2026-12-18T12:00:00+00:00",
    }
    data.update(extra)
    return data


def _channel(text="hi all", idx=0, **extra) -> dict:
    data = {
        "entry_id": RADIO,
        "entity_id": "binary_sensor.meshcore_aaaaaa_ch_0_messages",
        "message_type": "channel",
        "channel_idx": idx,
        "channel": "Public",
        "sender_name": "Bob",
        "message": text,
        "timestamp": "2026-12-18T12:00:00+00:00",
    }
    data.update(extra)
    return data


DM_KEY = nt.conversation_key(RADIO, nt.KIND_CONTACT, PREFIX)
CH_KEY = nt.conversation_key(RADIO, nt.KIND_CHANNEL, "0")


@pytest.fixture
def radios(hass: HomeAssistant):
    coord = MagicMock()
    coord.api = MagicMock()
    coord.api.node_name = ""
    coord.name = "Base Station"
    coord.pubkey = "aaaaaa" + "0" * 58
    other = MagicMock()
    other.api = MagicMock()
    other.api.node_name = ""
    other.name = "Other"
    other.pubkey = "bbbbbb" + "0" * 58
    hass.data[MESHCORE_DOMAIN] = {RADIO: coord, OTHER_RADIO: other}
    for entry_id in (RADIO, OTHER_RADIO):
        MockConfigEntry(domain=MESHCORE_DOMAIN, entry_id=entry_id).add_to_hass(hass)
    return hass.data[MESHCORE_DOMAIN]


@pytest.fixture
def sent(hass: HomeAssistant):
    """Calls to two fake Home Assistant app notify actions."""
    calls: list[tuple[str, dict]] = []

    async def _record(call: ServiceCall) -> None:
        calls.append((call.service, dict(call.data)))

    for service in ("mobile_app_pixel", "mobile_app_iphone"):
        hass.services.async_register("notify", service, _record)
    return calls


async def _user(hass: HomeAssistant, name: str):
    return await hass.auth.async_create_user(name, group_ids=[GROUP_ID_USER])


def _phone(hass: HomeAssistant, user_id: str, name: str) -> None:
    MockConfigEntry(
        domain="mobile_app",
        data={"user_id": user_id, "device_name": name, "webhook_id": name},
    ).add_to_hass(hass)


@pytest.fixture
async def notifier(hass: HomeAssistant, radios):
    n = nt.ConversationNotifier(hass)
    await n.async_load()
    hass.data.setdefault(DOMAIN, {})["notifier"] = n
    return n


async def _ready_user(hass, notifier, name="Matt", phone="Pixel"):
    user = await _user(hass, name)
    _phone(hass, user.id, phone)
    notifier.set_settings(user.id, service=f"mobile_app_{phone.lower()}")
    return user


async def _deliver(hass, notifier, data, newly_stored=True) -> int:
    count = await notifier.async_handle_message(data, newly_stored=newly_stored)
    await hass.async_block_till_done()
    return count


# ─── pure helpers ────────────────────────────────────────────────────


def test_key_for_event_contact_and_channel() -> None:
    assert nt.key_for_event(_dm()) == DM_KEY
    assert nt.key_for_event(_dm(pubkey_prefix=PREFIX.upper() + "99")) == DM_KEY
    assert nt.key_for_event(_channel()) == CH_KEY
    assert nt.key_for_event(_dm(entry_id=None)) is None
    assert nt.key_for_event(_dm(pubkey_prefix="abc")) is None
    assert nt.key_for_event(_channel(idx=None)) is None
    assert nt.key_for_event(_channel(idx=True)) is None


@pytest.mark.parametrize(
    ("text", "expected"),
    [
        ("@[Base Station] are you there", True),
        ("hey @[base station]", True),
        ("@[ Base Station ] spaced", True),
        ("@[Base] nope", False),
        ("Base Station without at", False),
        ("@Base Station word form needs one word", False),
        ("", False),
    ],
)
def test_mentions_name_bracket_form(text: str, expected: bool) -> None:
    assert nt.mentions_name(text, "Base Station") is expected


def test_mentions_name_word_form_any_case() -> None:
    assert nt.mentions_name("ping @matt_radio", "Matt_Radio") is True
    assert nt.mentions_name("ping @matt_radio2", "Matt_Radio") is False
    assert nt.mentions_name("anything", "") is False


def test_panel_link_names_radio_kind_and_conversation() -> None:
    assert (
        nt.panel_link(RADIO, nt.KIND_CONTACT, PREFIX)
        == f"/meshcore-chat?entry={RADIO}&kind=contact&chat={PREFIX}"
    )


async def test_user_phones_lists_only_that_users_phones(hass: HomeAssistant) -> None:
    me = await _user(hass, "me")
    them = await _user(hass, "them")
    _phone(hass, me.id, "My Pixel")
    _phone(hass, them.id, "Their iPhone")
    assert nt.user_phones(hass, me.id) == [
        {"service": "mobile_app_my_pixel", "name": "My Pixel"}
    ]


# ─── sending ─────────────────────────────────────────────────────────


async def test_all_bell_sends_one_preview_with_link(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    assert await _deliver(hass, notifier, _dm("meet at noon")) == 1
    service, data = sent[0]
    assert service == "mobile_app_pixel"
    assert data["title"] == "Alice"
    assert data["message"] == "meet at noon"
    link = f"/meshcore-chat?entry={RADIO}&kind=contact&chat={PREFIX}"
    assert data["data"]["url"] == link
    assert data["data"]["clickAction"] == link


async def test_channel_preview_names_channel_and_sender(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, CH_KEY, nt.LEVEL_ALL)
    await _deliver(hass, notifier, _channel("x" * 300))
    _, data = sent[0]
    assert data["title"] == "Public"
    assert data["message"].startswith("Bob: x")
    assert len(data["message"]) == len("Bob: ") + nt.PREVIEW_LIMIT


async def test_sender_only_hides_the_text(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_settings(user.id, sender_only=True)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    await _deliver(hass, notifier, _dm("secret plans"))
    _, data = sent[0]
    assert data["message"] == "New message from Alice"
    assert "secret" not in str(data)


async def test_room_server_post_names_its_author(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    await _deliver(hass, notifier, _dm("post", sender_name="Room", author="Carol"))
    assert sent[0][1]["title"] == "Carol"


async def test_no_bell_or_off_sends_nothing(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    assert await _deliver(hass, notifier, _dm()) == 0
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_OFF)
    assert await _deliver(hass, notifier, _dm("again")) == 0
    assert sent == []


async def test_mentions_bell_needs_a_mention_of_this_radio(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, CH_KEY, nt.LEVEL_MENTIONS)
    assert await _deliver(hass, notifier, _channel("hello everyone")) == 0
    assert await _deliver(hass, notifier, _channel("@[Other] not us")) == 0
    assert await _deliver(hass, notifier, _channel("@[base station] you up?")) == 1


async def test_mentions_use_the_radio_the_conversation_belongs_to(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    other_key = nt.conversation_key(OTHER_RADIO, nt.KIND_CHANNEL, "0")
    notifier.set_bell(user.id, other_key, nt.LEVEL_MENTIONS)
    msg = _channel("@[Base Station] hi", entry_id=OTHER_RADIO)
    assert await _deliver(hass, notifier, msg) == 0
    msg = _channel("@Other hi", entry_id=OTHER_RADIO)
    assert await _deliver(hass, notifier, msg) == 1


async def test_mentions_match_the_name_the_radio_advertises(hass, notifier, sent, radios) -> None:
    # Renamed on the device: people use the advertised name, which can
    # differ from the Home Assistant entry name until a reload.
    radios[RADIO].api.node_name = "Hilltop"
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, CH_KEY, nt.LEVEL_MENTIONS)
    assert await _deliver(hass, notifier, _channel("@Hilltop are you there")) == 1
    assert await _deliver(hass, notifier, _channel("@[Base Station] still works")) == 1


async def test_a_bell_on_one_radio_ignores_the_same_conversation_on_another(
    hass, notifier, sent
) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    notifier.set_bell(user.id, CH_KEY, nt.LEVEL_ALL)
    assert await _deliver(hass, notifier, _dm("via b", entry_id=OTHER_RADIO)) == 0
    assert await _deliver(hass, notifier, _channel("via b", entry_id=OTHER_RADIO)) == 0
    assert await _deliver(hass, notifier, _dm("via a")) == 1


async def test_message_text_cannot_become_a_template(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    msg = _dm("{{ states('x') }} {% if %} {# c #}", sender_name="{{ evil }}")
    assert await _deliver(hass, notifier, msg) == 1
    data = sent[0][1]
    for text in (data["title"], data["message"]):
        assert "{{" not in text and "{%" not in text and "{#" not in text
    assert data["message"].replace("\u200b", "") == "{{ states('x') }} {% if %} {# c #}"


async def test_a_phone_that_is_no_longer_the_users_is_not_notified(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    # The phone is now signed in as someone else.
    other = await _user(hass, "Someone")
    for entry in hass.config_entries.async_entries("mobile_app"):
        hass.config_entries.async_update_entry(entry, data={**entry.data, "user_id": other.id})
    assert await _deliver(hass, notifier, _dm()) == 0
    assert sent == []


async def test_outgoing_and_already_stored_send_nothing(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    assert await _deliver(hass, notifier, _dm(outgoing=True)) == 0
    assert await _deliver(hass, notifier, _dm(), newly_stored=False) == 0
    assert sent == []


async def test_repeat_within_window_notifies_once(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    assert await _deliver(hass, notifier, _dm("same")) == 1
    later = _dm("same", timestamp="2026-12-18T12:00:01+00:00")
    assert await _deliver(hass, notifier, later) == 0
    assert await _deliver(hass, notifier, _dm("different")) == 1


async def test_spam_hidden_message_sends_nothing(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    spam = SpamFilter(hass)
    await spam.async_load()
    await spam.async_save_rule(RADIO, rule_id=None, field="text", pattern="spam", enabled=True)
    hass.data[DOMAIN]["spam_filter"] = spam
    assert await _deliver(hass, notifier, _dm("buy SPAM now")) == 0
    assert await _deliver(hass, notifier, _dm("real message")) == 1


async def test_open_conversation_is_silent_until_closed(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    close_a = notifier.add_viewer(user.id, DM_KEY)
    close_b = notifier.add_viewer(user.id, DM_KEY)
    assert await _deliver(hass, notifier, _dm("one")) == 0
    close_a()
    close_a()  # a second call must not release the other view
    assert await _deliver(hass, notifier, _dm("two")) == 0
    close_b()
    assert await _deliver(hass, notifier, _dm("three")) == 1


async def test_only_the_bell_owners_phone_is_notified(hass, notifier, sent) -> None:
    owner = await _ready_user(hass, notifier, "Owner", "Pixel")
    other = await _ready_user(hass, notifier, "Other", "iPhone")
    notifier.set_bell(owner.id, DM_KEY, nt.LEVEL_ALL)
    # The other user has this conversation open; the owner does not.
    notifier.add_viewer(other.id, DM_KEY)
    assert await _deliver(hass, notifier, _dm()) == 1
    assert [s for s, _ in sent] == ["mobile_app_pixel"]


async def test_missing_phone_action_or_inactive_user_sends_nothing(hass, notifier, sent) -> None:
    await _user(hass, "Owner")  # the first user is the owner, who cannot be deactivated
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    hass.services.async_remove("notify", "mobile_app_pixel")
    assert await _deliver(hass, notifier, _dm("a")) == 0
    hass.services.async_register("notify", "mobile_app_pixel", AsyncMock())
    await hass.auth.async_update_user(user, is_active=False)
    assert await _deliver(hass, notifier, _dm("b")) == 0


async def test_bell_needs_a_phone_and_phone_must_be_the_users(hass, notifier) -> None:
    user = await _user(hass, "Matt")
    with pytest.raises(ValueError):
        notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    other = await _user(hass, "Someone")
    _phone(hass, other.id, "Pixel")
    with pytest.raises(ValueError):
        notifier.set_settings(user.id, service="mobile_app_pixel")
    with pytest.raises(ValueError):
        notifier.set_bell(user.id, DM_KEY, "loud")


async def test_settings_survive_a_restart(hass, notifier) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_settings(user.id, sender_only=True)
    notifier.set_bell(user.id, CH_KEY, nt.LEVEL_MENTIONS)
    gone = nt.conversation_key("removed_radio", nt.KIND_CHANNEL, "1")
    notifier._users[user.id]["bells"][gone] = nt.LEVEL_ALL
    # The settings are written by the real delayed save, which Home
    # Assistant flushes when it stops.
    hass.bus.async_fire(EVENT_HOMEASSISTANT_FINAL_WRITE)
    await hass.async_block_till_done()
    again = nt.ConversationNotifier(hass)
    await again.async_load()
    settings = again.settings_for(user.id)
    assert settings["service"] == "mobile_app_pixel"
    assert settings["sender_only"] is True
    # The bell of a radio no longer in Home Assistant is dropped.
    assert settings["bells"] == {CH_KEY: nt.LEVEL_MENTIONS}


async def test_turning_off_a_bell_needs_no_phone_and_stores_nothing(hass, notifier) -> None:
    user = await _user(hass, "Matt")
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_OFF)
    assert user.id not in notifier._users
    with pytest.raises(ValueError):
        notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    assert user.id not in notifier._users


# ─── message handler wiring ──────────────────────────────────────────


async def test_handler_notifies_new_messages_but_not_stored_repeats(hass, notifier, sent) -> None:
    user = await _ready_user(hass, notifier)
    notifier.set_bell(user.id, DM_KEY, nt.LEVEL_ALL)
    store = MagicMock()
    store.store_message = AsyncMock(side_effect=[True, False])
    entry = MockConfigEntry(domain=DOMAIN, entry_id="chat_entry")
    entry.add_to_hass(hass)
    entry.runtime_data = MeshCoreChatRuntimeData(store=store)
    handler = _make_message_handler(hass, entry.entry_id)

    await handler(SimpleNamespace(data=_dm("first", id="m1")))
    await handler(SimpleNamespace(data=_dm("second", id="m1")))
    await hass.async_block_till_done()
    assert [d["message"] for _, d in sent] == ["first"]


# ─── websocket commands ──────────────────────────────────────────────


async def _ws(hass, hass_ws_client, user):
    refresh = await hass.auth.async_create_refresh_token(user, CLIENT_ID)
    return await hass_ws_client(hass, hass.auth.async_create_access_token(refresh))


@pytest.fixture
async def ws_hass(hass: HomeAssistant, notifier, hass_ws_client):
    ws_api.async_register_ws_commands(hass)
    return hass


async def test_ws_settings_round_trip(ws_hass, notifier, hass_ws_client, sent) -> None:
    user = await _user(ws_hass, "Matt")
    _phone(ws_hass, user.id, "Pixel")
    other = await _user(ws_hass, "Other")
    _phone(ws_hass, other.id, "iPhone")
    client = await _ws(ws_hass, hass_ws_client, user)

    await client.send_json({"id": 1, "type": "meshcore_chat/get_notification_settings"})
    reply = await client.receive_json()
    assert reply["result"]["phones"] == [{"service": "mobile_app_pixel", "name": "Pixel"}]
    assert reply["result"]["service"] is None

    bell = {"type": "meshcore_chat/set_conversation_bell", "entry_id": RADIO,
            "kind": "contact", "chat": PREFIX, "level": "all"}
    await client.send_json({"id": 2, **bell})
    reply = await client.receive_json()
    assert reply["success"] is False
    assert reply["error"]["code"] == "invalid_format"

    await client.send_json({"id": 3, "type": "meshcore_chat/set_notification_settings",
                            "service": "mobile_app_iphone"})
    reply = await client.receive_json()
    assert reply["success"] is False

    await client.send_json({"id": 4, "type": "meshcore_chat/set_notification_settings",
                            "service": "mobile_app_pixel", "sender_only": True})
    reply = await client.receive_json()
    assert reply["result"]["service"] == "mobile_app_pixel"
    assert reply["result"]["sender_only"] is True

    await client.send_json({"id": 5, **bell})
    reply = await client.receive_json()
    assert reply["result"]["bells"] == {DM_KEY: "all"}

    # The other user's settings are untouched.
    assert notifier.settings_for(other.id)["bells"] == {}


@pytest.mark.parametrize(
    ("entry_id", "kind", "chat"),
    [
        ("missing_radio", "contact", PREFIX),
        (RADIO, "contact", "short"),
        (RADIO, "contact", "zzzzzzzzzzzz"),
        (RADIO, "channel", "abc"),
    ],
)
async def test_ws_bell_rejects_unknown_conversations(
    ws_hass, notifier, hass_ws_client, entry_id, kind, chat
) -> None:
    user = await _user(ws_hass, "Matt")
    client = await _ws(ws_hass, hass_ws_client, user)
    await client.send_json({"id": 1, "type": "meshcore_chat/set_conversation_bell",
                            "entry_id": entry_id, "kind": kind, "chat": chat,
                            "level": "off"})
    reply = await client.receive_json()
    assert reply["success"] is False
    assert reply["error"]["code"] == "not_found"


async def test_ws_viewing_lasts_until_unsubscribed(ws_hass, notifier, hass_ws_client) -> None:
    user = await _user(ws_hass, "Matt")
    client = await _ws(ws_hass, hass_ws_client, user)
    await client.send_json({"id": 1, "type": "meshcore_chat/subscribe_viewing",
                            "entry_id": RADIO, "kind": "channel", "chat": 0})
    assert (await client.receive_json())["success"] is True
    assert notifier.is_viewing(user.id, CH_KEY)

    await client.send_json({"id": 2, "type": "unsubscribe_events", "subscription": 1})
    assert (await client.receive_json())["success"] is True
    assert not notifier.is_viewing(user.id, CH_KEY)


async def test_ws_viewing_ends_when_the_connection_closes(ws_hass, notifier, hass_ws_client) -> None:
    user = await _user(ws_hass, "Matt")
    client = await _ws(ws_hass, hass_ws_client, user)
    await client.send_json({"id": 1, "type": "meshcore_chat/subscribe_viewing",
                            "entry_id": RADIO, "kind": "contact", "chat": PREFIX})
    assert (await client.receive_json())["success"] is True
    assert notifier.is_viewing(user.id, DM_KEY)
    await client.close()
    await ws_hass.async_block_till_done()
    assert not notifier.is_viewing(user.id, DM_KEY)
