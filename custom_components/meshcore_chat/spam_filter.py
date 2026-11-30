"""Persistent local spam filtering for incoming MeshCore chat messages."""
from __future__ import annotations

import logging
import re
from collections import deque
from datetime import datetime, timezone
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

_LOGGER = logging.getLogger(__name__)
STORAGE_VERSION = 1
STORAGE_KEY = "meshcore_chat.spam_filter"
MAX_RULES = 64
MAX_PATTERN_LENGTH = 256
MAX_LOG_ENTRIES = 250
VALID_FIELDS = {"sender", "text", "channel"}
VALID_ACTIONS = {"block", "allow"}


class SpamFilterStore:
    """Store ordered regex rules and apply them to inbound messages.

    Rules are first-match-wins. An allow rule explicitly exempts a message;
    a block rule suppresses it. Filtering is disabled until the user enables it.
    """

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.enabled = False
        self.rules: list[dict[str, Any]] = []
        self.filtered_count = 0
        self.activity_log: deque[dict[str, Any]] = deque(maxlen=MAX_LOG_ENTRIES)

    async def async_load(self) -> None:
        data = await self._store.async_load()
        if not isinstance(data, dict):
            return
        self.enabled = bool(data.get("enabled", False))
        self.rules = self._validate_rules(data.get("rules", []))
        self.filtered_count = 0  # Session-only statistic; never restored from disk.
        self.activity_log.clear()  # Bounded, in-memory activity history.

    @staticmethod
    def _validate_rules(raw_rules: Any) -> list[dict[str, Any]]:
        if not isinstance(raw_rules, list):
            return []
        validated: list[dict[str, Any]] = []
        for raw in raw_rules[:MAX_RULES]:
            if not isinstance(raw, dict):
                continue
            field = raw.get("field")
            action = raw.get("action")
            pattern = raw.get("pattern")
            if (field not in VALID_FIELDS or action not in VALID_ACTIONS
                    or not isinstance(pattern, str)
                    or ("enabled" in raw and type(raw["enabled"]) is not bool)):
                continue
            pattern = pattern.strip()
            if not pattern or len(pattern) > MAX_PATTERN_LENGTH:
                continue
            # Reject the common catastrophic-backtracking shape: a quantified
            # group containing its own quantifier or alternation. Rules are
            # user-authored, but they run on every inbound radio message.
            if re.search(r"\([^)]*(?:[+*]|\|)[^)]*\)[+*{]", pattern):
                continue
            try:
                re.compile(pattern, re.IGNORECASE)
            except re.error:
                continue
            validated.append({
                "id": str(raw.get("id") or len(validated) + 1)[:64],
                "enabled": bool(raw.get("enabled", True)),
                "field": field,
                "pattern": pattern,
                "action": action,
            })
        return validated

    async def async_update(self, enabled: bool, rules: Any) -> None:
        validated = self._validate_rules(rules)
        # Reject rather than silently accepting a partially-invalid rule list.
        if isinstance(rules, list) and len(validated) != len(rules):
            raise ValueError("One or more rules are invalid. Check fields, actions, regex syntax and the 256-character limit.")
        self.enabled = bool(enabled)
        self.rules = validated
        await self._save()

    def should_filter(self, message: dict[str, Any]) -> bool:
        """Return True when an inbound message should be suppressed."""
        if not self.enabled or bool(message.get("outgoing", False)):
            return False
        values = {
            "sender": str(message.get("sender_name") or message.get("sender") or message.get("pubkey_prefix") or "")[:512],
            "text": str(message.get("message") or message.get("text") or "")[:2048],
            "channel": str(message.get("channel") or message.get("channel_name") or "")[:256],
        }
        for rule in self.rules:
            if not rule["enabled"]:
                continue
            try:
                matched = re.search(rule["pattern"], values[rule["field"]], re.IGNORECASE) is not None
            except re.error:  # Defensive against storage edited outside this integration.
                _LOGGER.warning("Ignoring invalid stored spam-filter regex")
                continue
            if matched:
                if rule["action"] == "block":
                    self.filtered_count += 1
                    self.activity_log.appendleft({
                        "timestamp": datetime.now(timezone.utc).isoformat(),
                        "sender": values["sender"][:160] or "Unknown sender",
                        "message": values["text"][:500],
                        "channel": values["channel"][:120],
                        "field": rule["field"],
                        "pattern": rule["pattern"],
                        "rule_id": rule["id"],
                    })
                    return True
                return False
        return False

    async def _save(self) -> None:
        try:
            await self._store.async_save({
                "enabled": self.enabled,
                "rules": self.rules,
            })
        except Exception:
            _LOGGER.exception("Failed to save MeshCore Chat spam-filter settings")
            raise

    def clear_activity_log(self) -> None:
        """Clear the in-memory blocked-message activity history."""
        self.activity_log.clear()

    def activity_as_dict(self) -> dict[str, Any]:
        """Return a safe, bounded copy of recent blocked-message events."""
        return {"entries": list(self.activity_log), "max_entries": MAX_LOG_ENTRIES}

    async def async_record_filtered(self) -> None:
        """Compatibility hook; activity is recorded synchronously in should_filter."""

    def as_dict(self) -> dict[str, Any]:
        return {
            "enabled": self.enabled,
            "rules": self.rules,
            "filtered_count": self.filtered_count,
        }
