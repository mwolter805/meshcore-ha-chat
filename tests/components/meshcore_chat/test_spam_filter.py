"""Tests for local MeshCore Chat spam-filter rule handling."""
from __future__ import annotations

from unittest.mock import AsyncMock, MagicMock
from collections import deque

import pytest

from custom_components.meshcore_chat.spam_filter import SpamFilterStore


def _filter(enabled: bool = True, rules: list[dict] | None = None) -> SpamFilterStore:
    instance = object.__new__(SpamFilterStore)
    instance.enabled = enabled
    instance.rules = rules or []
    instance.filtered_count = 0
    instance.activity_log = deque(maxlen=250)
    instance._store = MagicMock()
    instance._store.async_save = AsyncMock()
    return instance


def test_block_rule_matches_sender_case_insensitively() -> None:
    spam = _filter(rules=[{
        "id": "1", "enabled": True, "field": "sender",
        "pattern": "^spambot$", "action": "block",
    }])
    assert spam.should_filter({"sender_name": "SpamBot", "message": "hello"})
    assert spam.filtered_count == 1


def test_allow_rule_before_block_rule_exempts_message() -> None:
    spam = _filter(rules=[
        {"id": "1", "enabled": True, "field": "sender", "pattern": "^trusted$", "action": "allow"},
        {"id": "2", "enabled": True, "field": "text", "pattern": ".*", "action": "block"},
    ])
    assert not spam.should_filter({"sender_name": "trusted", "message": "anything"})
    assert spam.filtered_count == 0


def test_disabled_filter_and_outgoing_messages_are_never_blocked() -> None:
    rule = {"id": "1", "enabled": True, "field": "text", "pattern": ".*", "action": "block"}
    assert not _filter(enabled=False, rules=[rule]).should_filter({"message": "spam"})
    assert not _filter(rules=[rule]).should_filter({"outgoing": True, "message": "spam"})


def test_validation_rejects_invalid_and_dangerous_regex() -> None:
    assert SpamFilterStore._validate_rules([
        {"field": "text", "pattern": "[", "action": "block"},
        {"field": "text", "pattern": "(a+)+$", "action": "block"},
    ]) == []


@pytest.mark.asyncio
async def test_update_persists_enabled_state_and_rules() -> None:
    spam = _filter(enabled=False)
    await spam.async_update(True, [{
        "id": "1", "enabled": True, "field": "text",
        "pattern": "^advert$", "action": "block",
    }])
    assert spam.enabled is True
    assert len(spam.rules) == 1
    spam._store.async_save.assert_awaited_once()


def test_blocked_message_is_added_to_activity_log() -> None:
    spam = _filter(rules=[{
        "id": "rule-7", "enabled": True, "field": "text",
        "pattern": "crypto", "action": "block",
    }])
    assert spam.should_filter({
        "sender_name": "PromoNode", "message": "Free crypto offer", "channel": "General",
    })
    entry = spam.activity_as_dict()["entries"][0]
    assert entry["sender"] == "PromoNode"
    assert entry["message"] == "Free crypto offer"
    assert entry["channel"] == "General"
    assert entry["field"] == "text"
    assert entry["pattern"] == "crypto"
    assert entry["rule_id"] == "rule-7"
    assert entry["timestamp"].endswith("+00:00")


def test_activity_log_is_bounded_and_can_be_cleared() -> None:
    spam = _filter(rules=[{
        "id": "1", "enabled": True, "field": "text",
        "pattern": ".*", "action": "block",
    }])
    for index in range(300):
        spam.should_filter({"sender_name": "sender", "message": f"message {index}"})
    assert len(spam.activity_as_dict()["entries"]) == 250
    assert spam.activity_as_dict()["entries"][0]["message"] == "message 299"
    spam.clear_activity_log()
    assert spam.activity_as_dict()["entries"] == []
