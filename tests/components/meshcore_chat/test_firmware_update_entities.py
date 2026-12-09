"""The firmware update notice finds the parent's update entities by unique id.

The panel reads the live state of the returned entities itself. These tests
cover only the lookup: which entity id each companion and tracked repeater
gets, and that a parent without update entities (older than meshcore-ha 3.0.5)
produces ``None`` and no error.
"""
from __future__ import annotations

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er

from custom_components.meshcore_chat import ws_api
from custom_components.meshcore_chat.const import MESHCORE_DOMAIN

from .test_ws_api import _call_ws, _Connection, _make_coordinator


def _register(hass: HomeAssistant, unique_id: str, object_id: str) -> str:
    entry = er.async_get(hass).async_get_or_create(
        "update", MESHCORE_DOMAIN, unique_id, suggested_object_id=object_id
    )
    return entry.entity_id


def _two_entries(hass: HomeAssistant, prefix_a: str, prefix_b: str):
    coord_a = _make_coordinator(
        _tracked_repeaters=[{"pubkey_prefix": prefix_a, "name": "A"}]
    )
    coord_a.config_entry.entry_id = "radio-a"
    coord_b = _make_coordinator(
        _tracked_repeaters=[{"pubkey_prefix": prefix_b, "name": "B"}]
    )
    coord_b.config_entry.entry_id = "radio-b"
    hass.data[MESHCORE_DOMAIN] = {"radio-a": coord_a, "radio-b": coord_b}


async def _devices(hass: HomeAssistant) -> dict[str, dict]:
    conn = _Connection()
    await _call_ws(ws_api.ws_get_devices, hass, conn, {"id": 1})
    assert not conn.errors
    return {d["entry_id"]: d for d in conn.results[0][1]["devices"]}


async def test_companion_and_repeater_update_entities_are_found(hass):
    coord = _make_coordinator(
        _tracked_repeaters=[{"pubkey_prefix": "bbbbbbbbbb", "name": "R"}]
    )
    hass.data[MESHCORE_DOMAIN] = {"meshcore_entry": coord}
    companion = _register(hass, "meshcore_entry_firmware_update", "meshcore_aaaaaa_firmware")
    repeater = _register(
        hass,
        "meshcore_entry_repeater_bbbbbbbbbb_firmware_update",
        "meshcore_bbbbbbbbbb_firmware",
    )
    device = (await _devices(hass))["meshcore_entry"]
    assert device["firmware_update_entity_id"] == companion
    assert device["repeater_firmware_update_entity_ids"] == [repeater]

    conn = _Connection()
    await _call_ws(ws_api.ws_get_managed_devices, hass, conn, {"id": 2})
    assert conn.results[0][1]["repeaters"][0]["firmware_update_entity_id"] == repeater


async def test_parent_without_update_entities_gives_none_and_no_error(hass):
    """An older parent has no update entities: no id, no error."""
    coord = _make_coordinator(
        _tracked_repeaters=[{"pubkey_prefix": "bbbbbbbbbb", "name": "R"}]
    )
    hass.data[MESHCORE_DOMAIN] = {"meshcore_entry": coord}
    device = (await _devices(hass))["meshcore_entry"]
    assert device["firmware_update_entity_id"] is None
    assert device["repeater_firmware_update_entity_ids"] == []

    conn = _Connection()
    await _call_ws(ws_api.ws_get_managed_devices, hass, conn, {"id": 2})
    assert not conn.errors
    assert conn.results[0][1]["repeaters"][0]["firmware_update_entity_id"] is None


async def test_renamed_entity_is_still_found_by_unique_id(hass):
    coord = _make_coordinator()
    hass.data[MESHCORE_DOMAIN] = {"meshcore_entry": coord}
    original = _register(hass, "meshcore_entry_firmware_update", "meshcore_aaaaaa_firmware")
    renamed = "update.my_radio_firmware"
    er.async_get(hass).async_update_entity(original, new_entity_id=renamed)
    assert (await _devices(hass))["meshcore_entry"]["firmware_update_entity_id"] == renamed


async def test_same_repeater_prefix_in_two_entries_resolves_per_entry(hass):
    _two_entries(hass, "abcdef123456", "abcdef123456")
    a = _register(hass, "radio-a_repeater_abcdef123456_firmware_update", "radio_a_rpt")
    b = _register(hass, "radio-b_repeater_abcdef123456_firmware_update", "radio_b_rpt")
    assert a != b
    devices = await _devices(hass)
    assert devices["radio-a"]["repeater_firmware_update_entity_ids"] == [a]
    assert devices["radio-b"]["repeater_firmware_update_entity_ids"] == [b]


async def test_one_entry_without_update_entity_does_not_borrow_the_others(hass):
    _two_entries(hass, "abcdef123456", "abcdef123456")
    a = _register(hass, "radio-a_repeater_abcdef123456_firmware_update", "radio_a_rpt")
    devices = await _devices(hass)
    assert devices["radio-a"]["repeater_firmware_update_entity_ids"] == [a]
    assert devices["radio-b"]["repeater_firmware_update_entity_ids"] == []


async def test_prefix_of_any_width_is_used_verbatim(hass):
    """No truncation or padding: the stored prefix is the unique-id part."""
    coord = _make_coordinator(
        _tracked_repeaters=[
            {"pubkey_prefix": "ab12", "name": "short"},
            {"pubkey_prefix": "ab12cd34ef56ab12", "name": "long"},
        ]
    )
    hass.data[MESHCORE_DOMAIN] = {"meshcore_entry": coord}
    short = _register(hass, "meshcore_entry_repeater_ab12_firmware_update", "short_fw")
    long = _register(
        hass, "meshcore_entry_repeater_ab12cd34ef56ab12_firmware_update", "long_fw"
    )
    device = (await _devices(hass))["meshcore_entry"]
    assert device["repeater_firmware_update_entity_ids"] == [short, long]
