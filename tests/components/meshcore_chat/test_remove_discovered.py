"""Removing one discovered node through the parent's own action.

The parent's ``meshcore.remove_discovered_contact`` is replaced here by a
stand-in that behaves as the parent's v3.0.6 action does: a named entry
wins, no entry means the first radio, the prefix must match exactly one
discovered key or the action only logs and returns, and the matched record
is deleted with nothing raised and nothing returned.
"""

from __future__ import annotations

from types import MappingProxyType, SimpleNamespace
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_USER
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError

from custom_components.meshcore_chat import ws_api
from custom_components.meshcore_chat.const import MESHCORE_DOMAIN

from .test_ws_api import _call_ws, _Connection

RADIO_A = "radio_a"
RADIO_B = "radio_b"
KEY = "d15c0ffee001" + "1" * 52
OTHER = "aa11bb22cc33" + "2" * 52
ADDED = "addedc0ffee3" + "3" * 52
CLIENT_ID = "https://example.test/"


def _radio(entry_id: str, discovered: dict, added: dict | None = None, radio_contacts: dict | None = None):
    # meshcore-ha 3.x hands out the radio's contact table as a read-only
    # MappingProxyType (radio.py ``contacts``), not a dict.
    return SimpleNamespace(
        api=SimpleNamespace(connected=True, contacts=MappingProxyType(radio_contacts or {})),
        config_entry=SimpleNamespace(entry_id=entry_id),
        _discovered_contacts=discovered,
        _contacts=added or {},
    )


def _record(key: str, name: str) -> dict:
    return {"public_key": key, "adv_name": name, "lastmod": 1}


class _FakeParent:
    """The parent's remove action as v3.0.6 has it (see the module doc)."""

    def __init__(self, hass: HomeAssistant, *, works: bool = True, reheard: bool = False) -> None:
        self.hass = hass
        self.calls: list[dict] = []
        self.works = works
        self.reheard = reheard

    async def handle(self, call: ServiceCall) -> None:
        self.calls.append(dict(call.data))
        radios = self.hass.data[MESHCORE_DOMAIN]
        entry_id = call.data.get("entry_id") or next(iter(radios))
        coord = radios[entry_id]
        prefix = call.data["pubkey_prefix"]
        matches = [k for k in coord._discovered_contacts if k.startswith(prefix)]
        if len(matches) != 1 or not self.works:
            return
        record = coord._discovered_contacts.pop(matches[0])
        if self.reheard:
            coord._discovered_contacts[matches[0]] = dict(record)

    def register(self) -> _FakeParent:
        self.hass.services.async_register(MESHCORE_DOMAIN, "remove_discovered_contact", self.handle)
        return self


@pytest.fixture
def radios(hass: HomeAssistant) -> dict:
    # Radio B first: a call without entry_id reaches B, as the parent's
    # first-entry fallback would.
    hass.data[MESHCORE_DOMAIN] = {
        RADIO_B: _radio(RADIO_B, {KEY: _record(KEY, "Far Repeater"), OTHER: _record(OTHER, "Other")}),
        RADIO_A: _radio(RADIO_A, {KEY: _record(KEY, "Far Repeater"), OTHER: _record(OTHER, "Other")}),
    }
    return hass.data[MESHCORE_DOMAIN]


async def _remove(hass: HomeAssistant, entry_id: str = RADIO_A, key: str = KEY) -> _Connection:
    conn = _Connection()
    await _call_ws(
        ws_api.ws_remove_discovered_contact,
        hass,
        conn,
        {"id": 1, "type": "meshcore_chat/remove_discovered_contact", "entry_id": entry_id, "public_key": key},
    )
    return conn


async def test_removes_the_node_from_the_selected_radio_only(hass: HomeAssistant, radios) -> None:
    parent = _FakeParent(hass).register()
    conn = await _remove(hass)
    assert conn.errors == []
    assert conn.results == [(1, {"removed": True})]
    assert parent.calls == [{"entry_id": RADIO_A, "pubkey_prefix": KEY}]
    assert set(radios[RADIO_A]._discovered_contacts) == {OTHER}
    assert set(radios[RADIO_B]._discovered_contacts) == {KEY, OTHER}


async def test_upper_case_key_reaches_the_stored_key(hass: HomeAssistant, radios) -> None:
    parent = _FakeParent(hass).register()
    conn = await _remove(hass, key=KEY.upper())
    assert conn.results == [(1, {"removed": True})]
    assert parent.calls[0]["pubkey_prefix"] == KEY


async def test_discovered_list_in_chat_no_longer_shows_it(hass: HomeAssistant, radios) -> None:
    _FakeParent(hass).register()

    async def contacts_of(_hass, entry_id):
        coord = radios[entry_id]
        return [dict(c, added_to_node=False) for c in coord._discovered_contacts.values()]

    with patch.object(ws_api, "_get_contacts_via_service", side_effect=contacts_of):
        await _remove(hass)
        conn = _Connection()
        await _call_ws(
            ws_api.ws_get_contacts_paginated,
            hass,
            conn,
            {"id": 2, "category": "discovered", "entry_id": RADIO_A, "limit": 50, "offset": 0, "sort_by": "last_heard"},
        )
    keys = [c["public_key"] for c in conn.results[0][1]["contacts"]]
    assert keys == [OTHER]


@pytest.mark.parametrize("source", ["coordinator_contacts", "radio_contacts"])
async def test_refuses_an_added_contact_without_calling_the_parent(hass: HomeAssistant, source: str) -> None:
    added = {ADDED[:12]: {"public_key": ADDED, "adv_name": "Added"}} if source == "coordinator_contacts" else {}
    radio_contacts = {ADDED: {"public_key": ADDED}} if source == "radio_contacts" else {}
    discovered = {ADDED: dict(_record(ADDED, "Added"), added_to_node=True), OTHER: _record(OTHER, "Other")}
    hass.data[MESHCORE_DOMAIN] = {RADIO_A: _radio(RADIO_A, discovered, added, radio_contacts)}
    parent = _FakeParent(hass).register()
    conn = await _remove(hass, key=ADDED)
    assert conn.results == []
    assert [e[1] for e in conn.errors] == ["is_added"]
    assert parent.calls == []
    assert set(discovered) == {ADDED, OTHER}


async def test_reports_failure_when_the_parent_quietly_does_nothing(hass: HomeAssistant, radios) -> None:
    _FakeParent(hass, works=False).register()
    conn = await _remove(hass)
    assert conn.results == []
    assert [e[1] for e in conn.errors] == ["command_failed"]


async def test_removed_then_heard_again_counts_as_removed(hass: HomeAssistant, radios) -> None:
    _FakeParent(hass, reheard=True).register()
    conn = await _remove(hass)
    assert conn.errors == []
    assert conn.results == [(1, {"removed": True})]
    assert KEY in radios[RADIO_A]._discovered_contacts


async def test_unknown_node_is_not_found(hass: HomeAssistant, radios) -> None:
    parent = _FakeParent(hass).register()
    conn = await _remove(hass, key="f" * 64)
    assert [e[1] for e in conn.errors] == ["not_found"]
    assert parent.calls == []


async def test_unknown_radio_is_not_found(hass: HomeAssistant, radios) -> None:
    parent = _FakeParent(hass).register()
    conn = await _remove(hass, entry_id="radio_gone")
    assert [e[1] for e in conn.errors] == ["not_found"]
    assert parent.calls == []


async def test_parent_without_the_action_is_service_unavailable(hass: HomeAssistant, radios) -> None:
    conn = await _remove(hass)
    assert [e[1] for e in conn.errors] == ["service_unavailable"]
    assert set(radios[RADIO_A]._discovered_contacts) == {KEY, OTHER}


async def test_parent_error_is_reported(hass: HomeAssistant, radios) -> None:
    async def boom(call: ServiceCall) -> None:
        raise RuntimeError("radio exploded")

    hass.services.async_register(MESHCORE_DOMAIN, "remove_discovered_contact", boom)
    conn = await _remove(hass)
    assert conn.results == []
    assert len(conn.errors) == 1


@pytest.mark.parametrize("error", [ServiceValidationError, HomeAssistantError])
async def test_node_gone_before_the_parent_ran_counts_as_removed(hass: HomeAssistant, radios, error) -> None:
    """A parent that raises on no match, after the node left between Chat's check and the call."""

    async def gone_then_raise(call: ServiceCall) -> None:
        radios[RADIO_A]._discovered_contacts.pop(KEY)
        raise error("Discovered contact prefix must identify one contact")

    hass.services.async_register(MESHCORE_DOMAIN, "remove_discovered_contact", gone_then_raise)
    conn = await _remove(hass)
    assert conn.errors == []
    assert conn.results == [(1, {"removed": True})]


@pytest.mark.parametrize("error", [ServiceValidationError, HomeAssistantError])
async def test_parent_error_after_a_new_advert_replaced_the_record_is_reported(
    hass: HomeAssistant, radios, error
) -> None:
    """A fresh advert put a new record under the key, then the parent refused."""

    async def replaced_then_raise(call: ServiceCall) -> None:
        discovered = radios[RADIO_A]._discovered_contacts
        discovered[KEY] = dict(discovered[KEY])
        raise error("refused")

    hass.services.async_register(MESHCORE_DOMAIN, "remove_discovered_contact", replaced_then_raise)
    conn = await _remove(hass)
    assert conn.results == []
    assert len(conn.errors) == 1
    assert KEY in radios[RADIO_A]._discovered_contacts


@pytest.mark.parametrize("error", [ServiceValidationError, HomeAssistantError])
async def test_parent_validation_error_with_node_still_there_is_reported(
    hass: HomeAssistant, radios, error
) -> None:
    async def refuse(call: ServiceCall) -> None:
        raise error("refused")

    hass.services.async_register(MESHCORE_DOMAIN, "remove_discovered_contact", refuse)
    conn = await _remove(hass)
    assert conn.results == []
    assert len(conn.errors) == 1
    assert KEY in radios[RADIO_A]._discovered_contacts


async def _client(hass: HomeAssistant, hass_ws_client, *, admin: bool):
    user = await hass.auth.async_create_user(
        "admin" if admin else "plain",
        group_ids=[GROUP_ID_ADMIN if admin else GROUP_ID_USER],
    )
    refresh = await hass.auth.async_create_refresh_token(user, CLIENT_ID)
    return await hass_ws_client(hass, hass.auth.async_create_access_token(refresh))


async def test_only_administrators_can_remove(hass: HomeAssistant, radios, hass_ws_client) -> None:
    ws_api.async_register_ws_commands(hass)
    parent = _FakeParent(hass).register()
    command = {"type": "meshcore_chat/remove_discovered_contact", "entry_id": RADIO_A, "public_key": KEY}

    plain = await _client(hass, hass_ws_client, admin=False)
    await plain.send_json({"id": 1, **command})
    denied = await plain.receive_json()
    assert denied["success"] is False and denied["error"]["code"] == "unauthorized"
    assert parent.calls == []
    assert set(radios[RADIO_A]._discovered_contacts) == {KEY, OTHER}

    admin = await _client(hass, hass_ws_client, admin=True)
    await admin.send_json({"id": 1, **command})
    allowed = await admin.receive_json()
    assert allowed["success"] is True and allowed["result"] == {"removed": True}
    assert set(radios[RADIO_A]._discovered_contacts) == {OTHER}


async def test_schema_needs_a_radio_and_a_full_key(hass: HomeAssistant, radios, hass_ws_client) -> None:
    ws_api.async_register_ws_commands(hass)
    parent = _FakeParent(hass).register()
    admin = await _client(hass, hass_ws_client, admin=True)
    await admin.send_json({"id": 1, "type": "meshcore_chat/remove_discovered_contact", "public_key": KEY})
    assert (await admin.receive_json())["error"]["code"] == "invalid_format"
    await admin.send_json(
        {"id": 2, "type": "meshcore_chat/remove_discovered_contact", "entry_id": RADIO_A, "public_key": KEY[:12]}
    )
    assert (await admin.receive_json())["error"]["code"] == "invalid_format"
    assert parent.calls == []


# ─── clear all keeps added contacts ─────────────────────────────────


async def test_clear_all_keeps_a_discovered_record_of_an_added_contact(hass: HomeAssistant) -> None:
    discovered = {ADDED: dict(_record(ADDED, "Added"), added_to_node=True), OTHER: _record(OTHER, "Other")}
    coord = MagicMock()
    coord.api = MagicMock()
    coord.api.contacts = {}
    coord.config_entry = MagicMock(entry_id=RADIO_A)
    coord._discovered_contacts = discovered
    coord._contacts = {ADDED[:12]: {"public_key": ADDED}}
    coord.tracked_diagnostic_binary_contacts = {ADDED, OTHER}
    coord._store.async_save = AsyncMock()
    coord.data = {}
    hass.data[MESHCORE_DOMAIN] = {RADIO_A: coord}

    reg = MagicMock()
    reg.async_get_entity_id = MagicMock(side_effect=lambda domain, platform, uid: f"binary_sensor.{uid}")
    with patch("homeassistant.helpers.entity_registry.async_get", return_value=reg):
        conn = _Connection()
        await _call_ws(ws_api.ws_clear_discovered_contacts, hass, conn, {"id": 1, "entry_id": RADIO_A})

    assert conn.results == [(1, {"removed": 1})]
    assert set(discovered) == {ADDED}
    assert coord.tracked_diagnostic_binary_contacts == {ADDED}
    reg.async_remove.assert_called_once_with(f"binary_sensor.{RADIO_A}_contact_{OTHER[:12]}")
