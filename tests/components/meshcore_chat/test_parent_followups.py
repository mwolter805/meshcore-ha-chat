"""Tests for the meshcore-ha 3.0.6 follow-ups in ``ws_api``.

Covers the fallback device status (it judges a node by the poll interval the
parent uses), the Online sensor lookup by unique id (a renamed sensor still
drives the Devices tab), and search matching a room post's writer.

The coordinator fixtures and the websocket helpers come from ``test_ws_api``.
"""
from __future__ import annotations

import time
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.meshcore_chat import ws_api

from .test_ws_api import (  # noqa: F401 - fixtures are used by name
    _Connection,
    _call_ws,
    companion_entry,
    coordinator,
)

PREFIX = "abc123def456"


async def _managed(hass: HomeAssistant) -> dict:
    conn = _Connection()
    await _call_ws(ws_api.ws_get_managed_devices, hass, conn, {"id": 1})
    assert not conn.errors
    return conn.results[0][1]


# ─── fallback device status uses the parent's poll interval ──────────────


def _track_repeater(coordinator: MagicMock, configured: int, seconds_ago: int) -> None:
    coordinator._tracked_repeaters = [
        {"pubkey_prefix": PREFIX, "name": "Hill", "update_interval": configured}
    ]
    coordinator._last_successful_request = {PREFIX: time.time() - seconds_ago}


async def test_status_uses_the_interval_the_parent_raised(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    """Configured 600 s, parent raised it to 7200 s: 5000 s ago is still online."""
    _track_repeater(coordinator, configured=600, seconds_ago=5000)
    coordinator.get_device_update_interval = MagicMock(return_value=7200)
    payload = await _managed(hass)
    assert payload["repeaters"][0]["status"] == "online"
    coordinator.get_device_update_interval.assert_called_with(PREFIX)
    # The configured value is still what the page shows as the node's setting.
    assert payload["repeaters"][0]["update_interval"] == 600


async def test_status_without_the_method_uses_the_configured_interval(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    """Same data, a parent with no helper: today's behaviour (offline)."""
    _track_repeater(coordinator, configured=600, seconds_ago=5000)
    del coordinator.get_device_update_interval  # a MagicMock would invent it
    assert not hasattr(coordinator, "get_device_update_interval")
    payload = await _managed(hass)
    assert payload["repeaters"][0]["status"] == "offline"


async def test_status_applies_to_tracked_clients(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    coordinator._tracked_clients = [
        {"pubkey_prefix": PREFIX, "name": "Walker", "update_interval": 600}
    ]
    coordinator._last_successful_request = {PREFIX: time.time() - 5000}
    coordinator.get_device_update_interval = MagicMock(return_value=7200)
    assert (await _managed(hass))["clients"][0]["status"] == "online"


@pytest.mark.parametrize("bad", [None, "7200", True, MagicMock(), [7200]])
def test_effective_interval_ignores_a_value_that_is_not_a_number(bad) -> None:
    parent = SimpleNamespace(get_device_update_interval=lambda prefix: bad)
    assert ws_api._effective_update_interval(parent, PREFIX, 600) == 600


def test_effective_interval_ignores_a_helper_that_raises() -> None:
    def boom(prefix: str) -> int:
        raise RuntimeError("parent internals changed")

    parent = SimpleNamespace(get_device_update_interval=boom)
    assert ws_api._effective_update_interval(parent, PREFIX, 600) == 600


def test_effective_interval_without_the_method_or_with_a_number() -> None:
    assert ws_api._effective_update_interval(SimpleNamespace(), PREFIX, 600) == 600
    parent = SimpleNamespace(get_device_update_interval=lambda prefix: 3600)
    assert ws_api._effective_update_interval(parent, PREFIX, 600) == 3600
    parent = SimpleNamespace(get_device_update_interval=lambda prefix: 1800.0)
    assert ws_api._effective_update_interval(parent, PREFIX, 600) == 1800.0


# ─── a renamed Online sensor still drives the Devices tab ─────────────────


def _register_online(hass: HomeAssistant, node_type: str, name_part: str, object_id: str) -> None:
    """Register the parent's Online sensor the way the parent names its unique id."""
    unique_id = f"meshcore_entry_{node_type}_{PREFIX}_online_{PREFIX[:10]}_{name_part}"
    er.async_get(hass).async_get_or_create(
        "binary_sensor",
        "meshcore",
        unique_id,
        suggested_object_id=object_id,
    )


async def test_renamed_repeater_online_sensor_is_found_by_unique_id(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    coordinator._tracked_repeaters = [{"pubkey_prefix": PREFIX, "name": "Hill", "update_interval": 600}]
    _register_online(hass, "repeater", "hill", "my_renamed_hill_online")
    repeater = (await _managed(hass))["repeaters"][0]
    assert repeater["status_entity_id"] == "binary_sensor.my_renamed_hill_online"


async def test_renamed_client_online_sensor_is_found_by_unique_id(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    coordinator._tracked_clients = [{"pubkey_prefix": PREFIX, "name": "Walker", "update_interval": 600}]
    _register_online(hass, "client", "walker", "walker_phone_online")
    client = (await _managed(hass))["clients"][0]
    assert client["status_entity_id"] == "binary_sensor.walker_phone_online"


def _register_linked_online(
    hass: HomeAssistant, entry_id: str, node_type: str, prefix: str, old_name: str, object_id: str
) -> None:
    """Register an Online sensor linked to a real config entry, under the node's OLD name."""
    entry = MockConfigEntry(domain="meshcore", entry_id=entry_id)
    entry.add_to_hass(hass)
    er.async_get(hass).async_get_or_create(
        "binary_sensor",
        "meshcore",
        f"{entry_id}_{node_type}_{prefix}_online_{prefix[:10]}_{old_name}",
        suggested_object_id=object_id,
        config_entry=entry,
    )


async def test_online_sensor_is_found_after_the_node_itself_was_renamed(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    """The unique id still ends with the old node name; the new name must not matter."""
    coordinator._tracked_repeaters = [{"pubkey_prefix": PREFIX, "name": "Hill Top", "update_interval": 600}]
    coordinator._tracked_clients = [{"pubkey_prefix": PREFIX, "name": "Walker Two", "update_interval": 600}]
    _register_linked_online(hass, "meshcore_entry", "repeater", PREFIX, "hill", "hill_online")
    er.async_get(hass).async_get_or_create(
        "binary_sensor", "meshcore",
        f"meshcore_entry_client_{PREFIX}_online_{PREFIX[:10]}_walker",
        suggested_object_id="walker_online",
        config_entry=hass.config_entries.async_get_entry("meshcore_entry"),
    )
    payload = await _managed(hass)
    assert payload["repeaters"][0]["status_entity_id"] == "binary_sensor.hill_online"
    assert payload["clients"][0]["status_entity_id"] == "binary_sensor.walker_online"


async def test_online_sensor_lookup_ignores_other_entries_nodes_and_platforms(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    coordinator._tracked_repeaters = [{"pubkey_prefix": PREFIX, "name": "Hill", "update_interval": 600}]
    other = MockConfigEntry(domain="meshcore", entry_id="other_entry")
    other.add_to_hass(hass)
    reg = er.async_get(hass)
    # Same node on another radio's entry, another node on this entry's radio,
    # and a same-looking id from another platform.
    reg.async_get_or_create("binary_sensor", "meshcore", f"other_entry_repeater_{PREFIX}_online_x_hill",
                            suggested_object_id="wrong_radio", config_entry=other)
    mine = MockConfigEntry(domain="meshcore", entry_id="meshcore_entry")
    mine.add_to_hass(hass)
    reg.async_get_or_create("binary_sensor", "meshcore", f"meshcore_entry_repeater_ffffffffffff_online_x_hill",
                            suggested_object_id="wrong_node", config_entry=mine)
    reg.async_get_or_create("binary_sensor", "other_platform", f"meshcore_entry_repeater_{PREFIX}_online_x_hill",
                            suggested_object_id="wrong_platform", config_entry=mine)
    repeater = (await _managed(hass))["repeaters"][0]
    assert repeater["status_entity_id"] == f"binary_sensor.meshcore_{PREFIX[:10]}_online_hill"


async def test_online_sensor_falls_back_to_the_name_pattern_when_not_registered(
    hass: HomeAssistant, coordinator: MagicMock
) -> None:
    coordinator._tracked_repeaters = [{"pubkey_prefix": PREFIX, "name": "Hill", "update_interval": 600}]
    coordinator._tracked_clients = [{"pubkey_prefix": PREFIX, "name": "Walker", "update_interval": 600}]
    payload = await _managed(hass)
    assert payload["repeaters"][0]["status_entity_id"] == f"binary_sensor.meshcore_{PREFIX[:10]}_online_hill"
    assert payload["clients"][0]["status_entity_id"] == f"binary_sensor.meshcore_{PREFIX[:10]}_online_walker"


# ─── search matches a room post's writer ──────────────────────────────────

ROOM_POSTS = [
    {"id": "1", "text": "Anyone seen the new repeater?", "sender": "Hilltop Room",
     "author": "Dana", "signature": "a1b2c3d4", "timestamp": "t1"},
    {"id": "2", "text": "Count me in.", "sender": "Hilltop Room",
     "author": None, "signature": "ffeeddcc", "timestamp": "t2"},
    {"id": "3", "text": "plain channel text", "sender": "Bob", "timestamp": "t3"},
]


async def _search(hass: HomeAssistant, companion_entry: MockConfigEntry, query: str) -> set[str]:
    store = companion_entry.runtime_data.store
    store.get_message_index = MagicMock(return_value={"binary_sensor.room": {}})
    store._load_for_search = AsyncMock(return_value=list(ROOM_POSTS))
    conn = _Connection()
    await _call_ws(ws_api.ws_search_stored_messages, hass, conn, {"id": 1, "query": query, "limit": 20})
    assert not conn.errors
    return {hit["id"] for hit in conn.results[0][1]["results"]}


async def test_search_matches_a_room_post_writer_name(
    hass: HomeAssistant, companion_entry: MockConfigEntry
) -> None:
    assert await _search(hass, companion_entry, "dana") == {"1"}


async def test_search_still_matches_text_and_sender_and_survives_missing_authors(
    hass: HomeAssistant, companion_entry: MockConfigEntry
) -> None:
    assert await _search(hass, companion_entry, "count me") == {"2"}
    assert await _search(hass, companion_entry, "bob") == {"3"}
    # The room's name is still the sender of its posts.
    assert await _search(hass, companion_entry, "hilltop") == {"1", "2"}
    assert await _search(hass, companion_entry, "nobody") == set()


async def test_search_result_carries_author_and_signature(
    hass: HomeAssistant, companion_entry: MockConfigEntry
) -> None:
    store = companion_entry.runtime_data.store
    store.get_message_index = MagicMock(return_value={"binary_sensor.room": {}})
    store._load_for_search = AsyncMock(return_value=list(ROOM_POSTS))
    conn = _Connection()
    await _call_ws(ws_api.ws_search_stored_messages, hass, conn, {"id": 1, "query": "dana", "limit": 20})
    hit = conn.results[0][1]["results"][0]
    assert hit["author"] == "Dana" and hit["signature"] == "a1b2c3d4"
