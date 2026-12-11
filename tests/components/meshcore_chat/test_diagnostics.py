"""Tests for the MeshCore Chat diagnostics download."""
from __future__ import annotations

from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.meshcore_chat.const import DOMAIN
from custom_components.meshcore_chat.diagnostics import (
    async_get_config_entry_diagnostics,
)
from custom_components.meshcore_chat.spam_filter import SpamFilter
from custom_components.meshcore_chat.unread_tracking import UnreadTracker


async def test_diagnostics_with_a_real_tracker_and_spam_filter(hass: HomeAssistant) -> None:
    """The download works with the real tracker, not only a mock of it."""
    entry = MockConfigEntry(domain=DOMAIN, title="MeshCore Chat")
    entry.add_to_hass(hass)
    entry.runtime_data = None  # set up without a message store
    tracker = UnreadTracker(hass, entry.entry_id)
    await tracker.mark_read("binary_sensor.meshcore_aaaaaa_ch_0_messages", "m1")
    spam = SpamFilter(hass)
    await spam.async_load()
    hass.data[DOMAIN] = {"unread_tracker": tracker, "spam_filter": spam}

    data = await async_get_config_entry_diagnostics(hass, entry)

    assert data["unread_tracker"] == {"conversations_with_read_marker": 1}
    assert data["spam_filter"]["rules_by_status"] == {}
    assert data["spam_filter"]["rule_timeouts"] == 0
    tracker.clear()
