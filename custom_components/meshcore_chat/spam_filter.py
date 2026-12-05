"""Persistent local spam filtering and an on-device learning classifier."""
from __future__ import annotations

import logging
import math
import re
from collections import Counter, deque
from datetime import datetime, timezone
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

_LOGGER = logging.getLogger(__name__)
STORAGE_VERSION = 1
STORAGE_KEY = "meshcore_chat.spam_filter"
LEARNER_STORAGE_VERSION = 1
LEARNER_STORAGE_KEY = "meshcore_chat.spam_learner"
MAX_RULES = 64
MAX_PATTERN_LENGTH = 256
MAX_LOG_ENTRIES = 250
MAX_TRAINING_EXAMPLES = 500
MAX_TRAINING_TEXT = 2048
VALID_FIELDS = {"sender", "text", "channel"}
VALID_ACTIONS = {"block", "allow"}
VALID_LABELS = {"spam", "legitimate"}


def _normalise(text: str) -> str:
    """Normalise common spam obfuscation while retaining useful word shapes."""
    value = text.lower().translate(str.maketrans({
        "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t",
        "@": "a", "$": "s",
    }))
    value = re.sub(r"https?://\S+|www\.\S+", " urltoken ", value)
    value = re.sub(r"[^a-z0-9]+", " ", value)
    return re.sub(r"\s+", " ", value).strip()


def _features(text: str) -> list[str]:
    """Return bounded word and character n-gram features for robust matching."""
    normal = _normalise(text)[:MAX_TRAINING_TEXT]
    if not normal:
        return []
    features = [f"w:{word}" for word in re.findall(r"[a-z0-9]{2,}", normal)]
    compact = normal.replace(" ", "_")
    features.extend(f"c:{compact[i:i + 3]}" for i in range(max(0, len(compact) - 2)))
    # Repeated features add little value and can overweight deliberately repeated text.
    return list(dict.fromkeys(features))[:240]


class LocalSpamLearner:
    """Small multinomial Naive Bayes learner; all examples stay in HA storage."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, LEARNER_STORAGE_VERSION, LEARNER_STORAGE_KEY)
        self.enabled = True
        self.mode = "observe"  # observe | block
        self.threshold = 0.95
        self.examples: dict[str, list[str]] = {"spam": [], "legitimate": []}
        self.analyzed_count = 0
        self.blocked_count = 0
        self.last_score: float | None = None
        self._model_cache: tuple[dict[str, Counter], dict[str, int], set[str]] | None = None

    async def async_load(self) -> None:
        data = await self._store.async_load()
        if not isinstance(data, dict):
            return
        self.enabled = bool(data.get("enabled", True))
        self.mode = data.get("mode") if data.get("mode") in {"observe", "block"} else "observe"
        try:
            threshold = float(data.get("threshold", 0.95))
        except (TypeError, ValueError):
            threshold = 0.95
        self.threshold = min(0.999, max(0.70, threshold))
        raw = data.get("examples", {})
        self._model_cache = None
        if isinstance(raw, dict):
            for label in VALID_LABELS:
                items = raw.get(label, [])
                if isinstance(items, list):
                    self.examples[label] = [
                        item[:MAX_TRAINING_TEXT] for item in items
                        if isinstance(item, str) and item.strip()
                    ][-MAX_TRAINING_EXAMPLES:]

    async def async_configure(self, enabled: bool, mode: str, threshold: float) -> None:
        if mode not in {"observe", "block"}:
            raise ValueError("Mode must be observe or block")
        self.enabled = bool(enabled)
        self.mode = mode
        self.threshold = min(0.999, max(0.70, float(threshold)))
        await self._save()

    async def async_train(self, text: str, label: str) -> dict[str, Any]:
        if label not in VALID_LABELS:
            raise ValueError("Training label must be spam or legitimate")
        if not isinstance(text, str) or not text.strip() or len(text) > MAX_TRAINING_TEXT:
            raise ValueError(f"Training text must contain 1–{MAX_TRAINING_TEXT} characters")
        cleaned = text.strip()
        # Re-labelling an example corrects its previous class instead of
        # teaching the model that the exact same message belongs to both.
        changed = False
        other_label = "legitimate" if label == "spam" else "spam"
        other_samples = self.examples[other_label]
        filtered = [sample for sample in other_samples if _normalise(sample) != _normalise(cleaned)]
        if len(filtered) != len(other_samples):
            self.examples[other_label] = filtered
            changed = True
        samples = self.examples[label]
        # Keep duplicate submissions from skewing the model.
        if cleaned not in samples:
            samples.append(cleaned)
            del samples[:-MAX_TRAINING_EXAMPLES]
            changed = True
        if changed:
            self._model_cache = None
            await self._save()
        return self.as_dict()

    async def async_remove_example(self, label: str, index: int) -> dict[str, Any]:
        if label not in VALID_LABELS or index < 0 or index >= len(self.examples[label]):
            raise ValueError("Training example was not found")
        self.examples[label].pop(index)
        self._model_cache = None
        await self._save()
        return self.as_dict()

    def classify(self, text: str) -> float | None:
        """Return spam probability, or None until both classes have examples."""
        spam_docs = self.examples["spam"]
        good_docs = self.examples["legitimate"]
        if len(spam_docs) < 5 or len(good_docs) < 5:
            return None
        features = _features(text)
        if not features:
            return 0.0
        cached = getattr(self, "_model_cache", None)
        if cached is None:
            counts = {label: Counter() for label in VALID_LABELS}
            totals = {label: 0 for label in VALID_LABELS}
            vocabulary: set[str] = set()
            for label, documents in (("spam", spam_docs), ("legitimate", good_docs)):
                for document in documents:
                    doc_features = _features(document)
                    counts[label].update(doc_features)
                    totals[label] += len(doc_features)
                    vocabulary.update(doc_features)
            self._model_cache = (counts, totals, vocabulary)
        else:
            counts, totals, vocabulary = cached
        vocab_size = max(1, len(vocabulary))
        # Log-space multinomial Naive Bayes avoids numerical underflow.
        log_spam = math.log(len(spam_docs) / (len(spam_docs) + len(good_docs)))
        log_good = math.log(len(good_docs) / (len(spam_docs) + len(good_docs)))
        for feature in features:
            if feature not in vocabulary:
                continue
            log_spam += math.log((counts["spam"][feature] + 1) / (totals["spam"] + vocab_size))
            log_good += math.log((counts["legitimate"][feature] + 1) / (totals["legitimate"] + vocab_size))
        delta = max(-60.0, min(60.0, log_good - log_spam))
        return 1.0 / (1.0 + math.exp(delta))

    def as_dict(self) -> dict[str, Any]:
        return {
            "enabled": self.enabled,
            "mode": self.mode,
            "threshold": self.threshold,
            "spam_examples": len(self.examples["spam"]),
            "legitimate_examples": len(self.examples["legitimate"]),
            "total_examples": sum(len(v) for v in self.examples.values()),
            "analyzed_count": self.analyzed_count,
            "blocked_count": self.blocked_count,
            "ready": len(self.examples["spam"]) >= 5 and len(self.examples["legitimate"]) >= 5,
            "last_score": self.last_score,
        }

    async def _save(self) -> None:
        await self._store.async_save({
            "enabled": self.enabled,
            "mode": self.mode,
            "threshold": self.threshold,
            "examples": self.examples,
        })


class SpamFilterStore:
    """Store ordered regex rules and apply them before the local learned filter."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.enabled = False
        self.rules: list[dict[str, Any]] = []
        self.filtered_count = 0
        self.activity_log: deque[dict[str, Any]] = deque(maxlen=MAX_LOG_ENTRIES)
        self.learner = LocalSpamLearner(hass)

    async def async_load(self) -> None:
        data = await self._store.async_load()
        if isinstance(data, dict):
            self.enabled = bool(data.get("enabled", False))
            self.rules = self._validate_rules(data.get("rules", []))
        self.filtered_count = 0
        self.activity_log.clear()
        await self.learner.async_load()

    @staticmethod
    def _validate_rules(raw_rules: Any) -> list[dict[str, Any]]:
        if not isinstance(raw_rules, list):
            return []
        validated: list[dict[str, Any]] = []
        for raw in raw_rules[:MAX_RULES]:
            if not isinstance(raw, dict):
                continue
            field, action, pattern = raw.get("field"), raw.get("action"), raw.get("pattern")
            if (field not in VALID_FIELDS or action not in VALID_ACTIONS or not isinstance(pattern, str)
                    or ("enabled" in raw and type(raw["enabled"]) is not bool)):
                continue
            pattern = pattern.strip()
            if not pattern or len(pattern) > MAX_PATTERN_LENGTH:
                continue
            if re.search(r"\([^)]*(?:[+*]|\|)[^)]*\)[+*{]", pattern):
                continue
            try:
                re.compile(pattern, re.IGNORECASE)
            except re.error:
                continue
            validated.append({"id": str(raw.get("id") or len(validated) + 1)[:64],
                              "enabled": bool(raw.get("enabled", True)), "field": field,
                              "pattern": pattern, "action": action})
        return validated

    async def async_update(self, enabled: bool, rules: Any) -> None:
        validated = self._validate_rules(rules)
        if isinstance(rules, list) and len(validated) != len(rules):
            raise ValueError("One or more rules are invalid. Check fields, actions, regex syntax and the 256-character limit.")
        self.enabled, self.rules = bool(enabled), validated
        await self._save()

    def _log(self, values: dict[str, str], source: str, score: float | None = None,
             field: str = "text", pattern: str = "", rule_id: str = "") -> None:
        self.activity_log.appendleft({
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "sender": values["sender"][:160] or "Unknown sender",
            "message": values["text"][:500], "channel": values["channel"][:120],
            "field": field, "pattern": pattern, "rule_id": rule_id,
            "source": source, "score": score,
        })

    def should_filter(self, message: dict[str, Any]) -> bool:
        if not self.enabled or bool(message.get("outgoing", False)):
            return False
        values = {
            "sender": str(message.get("sender_name") or message.get("sender") or message.get("pubkey_prefix") or "")[:512],
            "text": str(message.get("message") or message.get("text") or "")[:MAX_TRAINING_TEXT],
            "channel": str(message.get("channel") or message.get("channel_name") or "")[:256],
        }
        for rule in self.rules:
            if not rule["enabled"]:
                continue
            try:
                matched = re.search(rule["pattern"], values[rule["field"]], re.IGNORECASE) is not None
            except re.error:
                _LOGGER.warning("Ignoring invalid stored spam-filter regex")
                continue
            if matched:
                if rule["action"] == "block":
                    self.filtered_count += 1
                    self._log(values, "regex", field=rule["field"], pattern=rule["pattern"], rule_id=rule["id"])
                    return True
                return False
        learner = self.learner
        if learner.enabled and values["text"]:
            learner.analyzed_count += 1
            score = learner.classify(values["text"])
            learner.last_score = score
            if score is not None and learner.mode == "block" and score >= learner.threshold:
                learner.blocked_count += 1
                self.filtered_count += 1
                self._log(values, "learned", score=round(score, 4))
                return True
        return False

    async def _save(self) -> None:
        await self._store.async_save({"enabled": self.enabled, "rules": self.rules})

    def clear_activity_log(self) -> None:
        self.activity_log.clear()

    def activity_as_dict(self) -> dict[str, Any]:
        return {"entries": list(self.activity_log), "max_entries": MAX_LOG_ENTRIES}

    async def async_record_filtered(self) -> None:
        """Compatibility hook; activity is recorded synchronously in should_filter."""

    def as_dict(self) -> dict[str, Any]:
        return {"enabled": self.enabled, "rules": self.rules, "filtered_count": self.filtered_count}
