"""Local spam filter for MeshCore Chat.

Administrators write rules that hide matching messages in the Chat panel.
A rule is a regular expression checked against a message's text or its
sender's name. Rules belong to one radio (one ``meshcore`` config entry)
and only hide: stored messages are never changed, nothing is blocked on
the radio, and switching a rule off or deleting it brings every message
back. A person's own sent messages are never checked.

Two protections keep a badly written pattern from stalling Home Assistant:

* **Compiling.** Large repeat counts are expanded when a pattern is
  compiled, with no time or memory limit (``a{10000000}`` takes gigabytes;
  so do deeply nested ``+``). ``pattern_cost`` refuses such patterns before
  they are compiled, both when a rule is saved and when saved rules load.
  It never reads a pattern the way ``regex`` does; it over-counts instead:
  every ``+`` doubles the weight and every ``{...}`` span multiplies it by
  its largest number plus one, wherever they appear and as if they were all
  nested, and a verbose flag (``(?x)``, which lets ``regex`` skip spaces
  inside a count) is refused. Over-counting can refuse a harmless pattern,
  never let a costly one through.

* **Matching.** Python's ``re`` cannot be interrupted, and it keeps the GIL
  while it runs, so even a worker thread freezes Home Assistant. Rules are
  checked with the third-party ``regex`` module, which stops a check after
  ``CHECK_TIMEOUT`` and, with ``concurrent=True``, releases the GIL. Checks
  of many messages run in an executor thread with a total time limit
  (``BATCH_BUDGET``); a live message is checked once on the event loop
  with a small limit (``LIVE_BUDGET``). A message whose check ran out of
  time is shown and is not remembered, so it is checked again next time.
  Batches check the newest messages first, so when the total limit runs
  out it is older messages that stay unchecked. A check that had (almost)
  the whole per-check limit and still ran out of time is a strike against
  its rule, on the batch and the live path alike; one cut short by the
  total limit is not. A rule with ``TIMEOUTS_TO_PAUSE`` strikes within
  ``STRIKE_WINDOW`` seconds is paused by Chat itself (whoever's request
  triggered it) until an administrator saves it again.

The idea of regular-expression spam rules, and a first version of them,
came from DarkButterfly85 in pull request #68.
"""
from __future__ import annotations

import logging
import re
import time
import uuid
from collections import OrderedDict
from collections.abc import Iterable
from typing import Any

import regex

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import DOMAIN, MESHCORE_DOMAIN
from .utils import message_id_for_event, message_sender

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
# One process-wide file; rules are keyed inside it by the radio's
# ``meshcore`` config-entry id: ``{"<entry_id>": {"rules": [...]}}``.
STORAGE_KEY_SPAM_RULES = "meshcore_chat.spam_rules"

# Fired (and passed on by the event relay) whenever a radio's rules change,
# including when Chat pauses a slow rule. Data: ``{"entry_id": <radio>}``.
EVENT_SPAM_RULES_UPDATED = "meshcore_chat_spam_rules_updated"

FIELD_TEXT = "text"
FIELD_SENDER = "sender"
FIELDS = (FIELD_TEXT, FIELD_SENDER)

MAX_RULES = 50
MAX_PATTERN_LENGTH = 200
MAX_PATTERN_COST = 50_000
MAX_TOTAL_COST = 250_000

CHECK_TIMEOUT = 0.02
LIVE_BUDGET = 0.02
BATCH_BUDGET = 0.25
TIMEOUTS_TO_PAUSE = 3
# Strikes older than this (seconds) no longer count towards a pause.
STRIKE_WINDOW = 600
# A timeout is a strike when the check had at least this share of
# CHECK_TIMEOUT (see ``_check_items``).
_STRIKE_FRACTION = 0.9

_FLAGS = regex.IGNORECASE | regex.VERSION0
_RESULT_CACHE_SIZE = 20_000
_LIVE_CACHE_SIZE = 256

_INLINE_FLAGS = re.compile(r"\(\?([A-Za-z0-9^-]*)")
_DIGIT_RUN = re.compile(r"[0-9]+")

# Refusal reasons returned by ``pattern_cost`` and used as rule statuses.
REASON_EMPTY = "empty"
REASON_TOO_LONG = "too_long"
REASON_VERBOSE = "verbose_flag"
REASON_TOO_COMPLEX = "too_complex"
REASON_TOTAL_TOO_COMPLEX = "total_too_complex"
REASON_INVALID = "invalid_pattern"


class SpamRuleError(Exception):
    """A rule could not be saved. ``reason`` is a stable code."""

    def __init__(self, reason: str, detail: str = "") -> None:
        super().__init__(detail or reason)
        self.reason = reason
        self.detail = detail


def pattern_cost(pattern: str) -> tuple[int | None, str | None]:
    """Return ``(cost, None)``, or ``(None, reason)`` when refused.

    Never compiles the pattern. See the module docstring for the rule.
    """
    if not pattern:
        return None, REASON_EMPTY
    if len(pattern) > MAX_PATTERN_LENGTH:
        return None, REASON_TOO_LONG
    for match in _INLINE_FLAGS.finditer(pattern):
        if "x" in match.group(1).lower():
            return None, REASON_VERBOSE
    limit = MAX_PATTERN_COST // len(pattern)
    weight = 1
    for _ in range(pattern.count("+")):
        weight *= 2
        if weight > limit:
            return None, REASON_TOO_COMPLEX
    start = pattern.find("{")
    while start != -1:
        end = pattern.find("}", start + 1)
        if end == -1:
            break  # no closing brace after this one: read as plain text
        runs = _DIGIT_RUN.findall(pattern, start + 1, end)
        if runs:
            biggest = max(int(r) if len(r) <= 9 else 10**9 for r in runs)
            weight *= biggest + 1
            if weight > limit:
                return None, REASON_TOO_COMPLEX
        start = pattern.find("{", start + 1)
    return weight * len(pattern), None


def exact_sender_pattern(name: str) -> str:
    """Pattern that matches exactly one sender name (letters in any case)."""
    return "^" + regex.escape(name, special_only=True, literal_spaces=True) + "$"


def _stored_subjects(message: dict) -> tuple[str, str]:
    """``(text, sender)`` of a stored message.

    A room server post is matched on its writer (``author``) when known.
    """
    sender = message.get("author") or message.get("sender") or ""
    return str(message.get("text") or ""), str(sender)


def _event_subjects(data: dict) -> tuple[str, str]:
    """``(text, sender)`` of a ``meshcore_message`` event, as it is stored."""
    text = data.get("message") or data.get("text") or ""
    return str(text), str(data.get("author") or message_sender(data))


def _check_items(
    rules: list[tuple[str, str, Any]],
    items: list[tuple[str, str, str]],
    deadline: float,
    concurrent: bool,
) -> tuple[dict[str, bool], set[str], list[str]]:
    """Check messages against compiled rules. Touches no shared state.

    ``rules``: ``(rule_id, field, compiled)``. ``items``: ``(msg_id, text,
    sender)``. Returns ``(results, unchecked, slow)``: ``results`` holds
    only definite answers (hidden or not); ``unchecked`` the ids whose check
    ran out of time; ``slow`` one rule id per check that ran out of time
    with at least ``_STRIKE_FRACTION`` of ``CHECK_TIMEOUT`` available (a
    live check starts with just under the full limit, because a little of
    the total has already passed; a check cut short by the total limit
    does not count).
    """
    results: dict[str, bool] = {}
    unchecked: set[str] = set()
    slow: list[str] = []
    skipped_rules: set[str] = set()
    for msg_id, text, sender in items:
        hidden = False
        complete = True
        for rule_id, field, compiled in rules:
            if rule_id in skipped_rules:
                complete = False
                continue
            subject = text if field == FIELD_TEXT else sender
            if not subject:
                continue
            left = deadline - time.monotonic()
            if left <= 0:
                complete = False
                break
            limit = min(CHECK_TIMEOUT, left)
            try:
                if compiled.search(subject, timeout=limit, concurrent=concurrent):
                    hidden = True
                    break
            except TimeoutError:
                complete = False
                if limit >= CHECK_TIMEOUT * _STRIKE_FRACTION:
                    slow.append(rule_id)
                    # One slow rule must not spend the whole limit.
                    skipped_rules.add(rule_id)
        if hidden or complete:
            results[msg_id] = hidden
        else:
            unchecked.add(msg_id)
    return results, unchecked, slow


class SpamFilter:
    """Per-radio hide rules, their storage, and the checks against them."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, STORAGE_KEY_SPAM_RULES
        )
        # radio entry id -> list of rule dicts (the stored form)
        self._rules: dict[str, list[dict[str, Any]]] = {}
        # (radio, rule id) -> compiled pattern; absent when refused
        self._compiled: dict[tuple[str, str], Any] = {}
        # (radio, rule id) -> refusal reason for a stored rule
        self._refused: dict[tuple[str, str], str] = {}
        # Monotonic times of each rule's recent strikes.
        self._timeouts: dict[tuple[str, str], list[float]] = {}
        self._version = 0
        self._results: OrderedDict[tuple[str, str], tuple[int, bool]] = OrderedDict()
        self._live: OrderedDict[tuple[str, str, int], bool] = OrderedDict()
        self.stats: dict[str, float | int] = {
            "longest_check_ms": 0.0,
            "messages_unchecked": 0,
            "rule_timeouts": 0,
            "rules_paused": 0,
        }

    # ── loading and saving ──────────────────────────────────────────────

    async def async_load(self) -> None:
        """Load saved rules. Refused patterns are kept but never compiled."""
        data = await self._store.async_load()
        rules: dict[str, list[dict[str, Any]]] = {}
        if isinstance(data, dict):
            for radio, block in data.items():
                raw = block.get("rules") if isinstance(block, dict) else None
                if not isinstance(raw, list):
                    continue
                clean = [r for r in (self._clean_rule(x) for x in raw) if r]
                if clean:
                    rules[str(radio)] = clean[:MAX_RULES]
        self._rules = rules
        for radio in list(self._rules):
            await self._async_compile_radio(radio)
        self._version += 1

    @staticmethod
    def _clean_rule(raw: Any) -> dict[str, Any] | None:
        if not isinstance(raw, dict):
            return None
        rule_id = raw.get("id")
        field = raw.get("field")
        pattern = raw.get("pattern")
        if not isinstance(rule_id, str) or field not in FIELDS or not isinstance(pattern, str):
            return None
        return {
            "id": rule_id,
            "field": field,
            "pattern": pattern,
            "enabled": bool(raw.get("enabled", True)),
            "paused": bool(raw.get("paused", False)),
            "paused_at": raw.get("paused_at") if isinstance(raw.get("paused_at"), str) else None,
        }

    async def _async_compile_radio(self, radio: str) -> None:
        """(Re)build the compiled patterns of one radio, guard first."""
        for key in [k for k in self._compiled if k[0] == radio]:
            del self._compiled[key]
        for key in [k for k in self._refused if k[0] == radio]:
            del self._refused[key]
        total = 0
        for rule in self._rules.get(radio, []):
            key = (radio, rule["id"])
            cost, reason = pattern_cost(rule["pattern"])
            if reason is None and rule["enabled"]:
                if total + cost > MAX_TOTAL_COST:
                    reason = REASON_TOTAL_TOO_COMPLEX
                else:
                    total += cost
            if reason is not None:
                self._refused[key] = reason
                continue
            try:
                self._compiled[key] = await self._hass.async_add_executor_job(
                    regex.compile, rule["pattern"], _FLAGS
                )
            except regex.error:
                self._refused[key] = REASON_INVALID

    def _data_to_save(self) -> dict[str, Any]:
        return {radio: {"rules": rules} for radio, rules in self._rules.items() if rules}

    def _changed(self, radio: str) -> None:
        self._version += 1
        self._hass.bus.async_fire(EVENT_SPAM_RULES_UPDATED, {"entry_id": radio})

    # ── administrator actions ───────────────────────────────────────────

    def radios(self) -> list[str]:
        """Entry ids of the radios that have rules."""
        return list(self._rules)

    def rules_for(self, radio: str) -> list[dict[str, Any]]:
        """Rules of one radio with a ``status`` for display."""
        out = []
        for rule in self._rules.get(radio, []):
            reason = self._refused.get((radio, rule["id"]))
            if reason:
                status = "refused"
            elif not rule["enabled"]:
                status = "off"
            elif rule["paused"]:
                status = "paused"
            else:
                status = "active"
            out.append({**rule, "status": status, "refused_reason": reason})
        return out

    async def async_save_rule(
        self,
        radio: str,
        *,
        rule_id: str | None,
        field: str,
        pattern: str,
        enabled: bool,
    ) -> dict[str, Any]:
        """Add or replace a rule. Saving clears a pause. Raises SpamRuleError."""
        if field not in FIELDS:
            raise SpamRuleError("invalid_field")
        cost, reason = pattern_cost(pattern)
        if reason is not None:
            raise SpamRuleError(reason)
        rules = self._rules.get(radio, [])
        existing = next((r for r in rules if r["id"] == rule_id), None) if rule_id else None
        if rule_id and existing is None:
            raise SpamRuleError("not_found")
        if existing is None and len(rules) >= MAX_RULES:
            raise SpamRuleError("too_many_rules")
        if enabled:
            other = sum(
                pattern_cost(r["pattern"])[0] or 0
                for r in rules
                if r["enabled"] and r is not existing
                and (radio, r["id"]) not in self._refused
            )
            if other + cost > MAX_TOTAL_COST:
                raise SpamRuleError(REASON_TOTAL_TOO_COMPLEX)
        try:
            await self._hass.async_add_executor_job(regex.compile, pattern, _FLAGS)
        except regex.error as err:
            raise SpamRuleError(REASON_INVALID, str(err)) from err

        rule = {
            "id": existing["id"] if existing else uuid.uuid4().hex,
            "field": field,
            "pattern": pattern,
            "enabled": enabled,
            "paused": False,
            "paused_at": None,
        }
        if existing:
            rules[rules.index(existing)] = rule
        else:
            rules.append(rule)
        self._rules[radio] = rules
        self._timeouts.pop((radio, rule["id"]), None)
        await self._async_compile_radio(radio)
        await self._store.async_save(self._data_to_save())
        self._changed(radio)
        return next(r for r in self.rules_for(radio) if r["id"] == rule["id"])

    async def async_delete_rule(self, radio: str, rule_id: str) -> bool:
        """Delete a rule. Returns False when it does not exist."""
        rules = self._rules.get(radio, [])
        kept = [r for r in rules if r["id"] != rule_id]
        if len(kept) == len(rules):
            return False
        if kept:
            self._rules[radio] = kept
        else:
            self._rules.pop(radio, None)
        self._timeouts.pop((radio, rule_id), None)
        await self._async_compile_radio(radio)
        await self._store.async_save(self._data_to_save())
        self._changed(radio)
        return True

    # ── which radio a conversation belongs to ───────────────────────────

    @callback
    def radio_for_entity(self, entity_id: str | None) -> str | None:
        """The ``meshcore`` entry id a conversation belongs to, or None.

        The entity registry's ``config_entry_id`` is used first, because an
        entity id can change (a user rename, or the parent renaming entities
        after a key change). Otherwise the ``.meshcore_<pubkey[:6]>_`` part
        of the entity id is matched against each radio's public key; a
        prefix shared by two radios matches neither.
        """
        if not entity_id:
            return None
        radios = {
            entry_id: coord
            for entry_id, coord in self._hass.data.get(MESHCORE_DOMAIN, {}).items()
            if hasattr(coord, "api")
        }
        if not radios:
            return None
        entry = er.async_get(self._hass).async_get(entity_id)
        if entry is not None and entry.config_entry_id in radios:
            return entry.config_entry_id
        lowered = entity_id.lower()
        matches = []
        for entry_id, coord in radios.items():
            prefix = str(getattr(coord, "pubkey", "") or "")[:6].lower()
            if len(prefix) == 6 and f".meshcore_{prefix}_" in lowered:
                matches.append(entry_id)
        return matches[0] if len(matches) == 1 else None

    @callback
    def applies_to(self, entity_id: str | None) -> bool:
        """Whether any active rule could hide messages of this conversation."""
        return bool(self._active_rules(self.radio_for_entity(entity_id)))

    def _active_rules(self, radio: str | None) -> list[tuple[str, str, Any]]:
        if radio is None:
            return []
        return [
            (rule["id"], rule["field"], self._compiled[(radio, rule["id"])])
            for rule in self._rules.get(radio, [])
            if rule["enabled"]
            and not rule["paused"]
            and (radio, rule["id"]) in self._compiled
        ]

    # ── checks ──────────────────────────────────────────────────────────

    def _remember(self, radio: str, version: int, results: dict[str, bool]) -> None:
        if version != self._version:
            return  # rules changed while checking
        for msg_id, hidden in results.items():
            key = (radio, msg_id)
            self._results[key] = (version, hidden)
            self._results.move_to_end(key)
        while len(self._results) > _RESULT_CACHE_SIZE:
            self._results.popitem(last=False)

    def _cached(self, radio: str, msg_id: str) -> bool | None:
        hit = self._results.get((radio, msg_id))
        if hit is not None and hit[0] == self._version:
            return hit[1]
        return None

    @callback
    def _record(self, radio: str, slow: list[str], unchecked: int, elapsed: float) -> None:
        """Book-keeping on the event loop after a check."""
        self.stats["longest_check_ms"] = max(
            float(self.stats["longest_check_ms"]), round(elapsed * 1000, 1)
        )
        self.stats["messages_unchecked"] = int(self.stats["messages_unchecked"]) + unchecked
        self.stats["rule_timeouts"] = int(self.stats["rule_timeouts"]) + len(slow)
        paused = False
        now = time.monotonic()
        for rule_id in slow:
            key = (radio, rule_id)
            # Only recent strikes count, so a busy host stalling an ordinary
            # rule now and then over days does not pause it.
            strikes = [t for t in self._timeouts.get(key, []) if now - t < STRIKE_WINDOW]
            strikes.append(now)
            self._timeouts[key] = strikes
            if len(strikes) < TIMEOUTS_TO_PAUSE:
                continue
            rule = next((r for r in self._rules.get(radio, []) if r["id"] == rule_id), None)
            if rule is None or rule["paused"]:
                continue
            # A system action: Chat pauses the rule, whoever's request
            # triggered the check. An administrator un-pauses it by saving.
            rule["paused"] = True
            rule["paused_at"] = dt_util.utcnow().isoformat()
            self.stats["rules_paused"] = int(self.stats["rules_paused"]) + 1
            paused = True
            _LOGGER.warning(
                "Spam filter rule %s paused: it ran out of time %d times in %d minutes",
                rule_id,
                len(strikes),
                STRIKE_WINDOW // 60,
            )
        if paused:
            self._store.async_delay_save(self._data_to_save, 1.0)
            self._changed(radio)

    async def async_hidden_ids(
        self, entity_id: str, messages: Iterable[dict]
    ) -> set[str]:
        """Ids of the stored messages (one conversation) that rules hide.

        A message whose check ran out of time is treated as shown and is
        checked again next time. ``messages`` come oldest first; they are
        checked newest first, so if the total limit runs out the messages
        left unchecked are the older ones, not the ones on screen.
        """
        radio = self.radio_for_entity(entity_id)
        rules = self._active_rules(radio)
        if not rules:
            return set()
        assert radio is not None
        hidden: set[str] = set()
        todo: list[tuple[str, str, str]] = []
        for m in reversed(list(messages)):
            msg_id = m.get("id")
            if not msg_id or m.get("outgoing"):
                continue
            known = self._cached(radio, msg_id)
            if known is None:
                text, sender = _stored_subjects(m)
                todo.append((msg_id, text, sender))
            elif known:
                hidden.add(msg_id)
        if not todo:
            return hidden
        version = self._version
        start = time.monotonic()
        results, unchecked, slow = await self._hass.async_add_executor_job(
            _check_items, rules, todo, start + BATCH_BUDGET, True
        )
        self._remember(radio, version, results)
        self._record(radio, slow, len(unchecked), time.monotonic() - start)
        hidden.update(i for i, h in results.items() if h)
        return hidden

    @callback
    def hidden_for_event(self, data: dict) -> bool:
        """Whether a live ``meshcore_message`` event is hidden.

        Runs on the event loop, at most once per message and rule version:
        every relay subscription asks, and the answer (including "ran out of
        time, show it") is shared through a small cache.
        """
        if data.get("outgoing"):
            return False
        radio = self.radio_for_entity(data.get("entity_id"))
        rules = self._active_rules(radio)
        if not rules:
            return False
        assert radio is not None
        msg_id = message_id_for_event(data)
        known = self._cached(radio, msg_id)
        if known is not None:
            return known
        live_key = (radio, msg_id, self._version)
        if live_key in self._live:
            return self._live[live_key]
        text, sender = _event_subjects(data)
        version = self._version
        start = time.monotonic()
        results, unchecked, slow = _check_items(
            rules, [(msg_id, text, sender)], start + LIVE_BUDGET, False
        )
        hidden = results.get(msg_id, False)
        self._live[live_key] = hidden
        while len(self._live) > _LIVE_CACHE_SIZE:
            self._live.popitem(last=False)
        self._remember(radio, version, results)
        self._record(radio, slow, len(unchecked), time.monotonic() - start)
        return hidden

    async def async_count_unread(
        self, store: Any, entity_id: str, cursor: str | None
    ) -> int:
        """Inbound messages after the read cursor that are not hidden."""
        unread = await store.unread_messages_after(entity_id, cursor)
        if not unread:
            return 0
        hidden = await self.async_hidden_ids(entity_id, unread)
        return sum(1 for m in unread if m.get("id") not in hidden)

    async def async_newest_visible_timestamp(
        self, entity_id: str, messages: list[dict]
    ) -> str | None:
        """Timestamp of the newest message that is not hidden."""
        step = 20
        end = len(messages)
        while end > 0:
            chunk = messages[max(0, end - step):end]
            hidden = await self.async_hidden_ids(entity_id, chunk)
            for m in reversed(chunk):
                if m.get("id") not in hidden:
                    ts = m.get("timestamp")
                    return ts if isinstance(ts, str) and ts else None
            end -= step
            step = min(step * 4, 500)
        return None


def get_spam_filter(hass: HomeAssistant) -> SpamFilter | None:
    """The process-wide filter, or None before Chat has set up."""
    return hass.data.get(DOMAIN, {}).get("spam_filter")
