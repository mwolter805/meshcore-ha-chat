"""Phone notifications for MeshCore Chat conversations.

Each Home Assistant user can put a bell on any conversation (a contact,
room server or channel of one radio) at one of three levels: off (the
default, stored as no entry), ``mentions`` or ``all``. A new incoming
message in a conversation with a bell sends a notification to the phone
that user chose, through the Home Assistant app's own notify action
(``notify.mobile_app_<phone>``). Nothing else delivers notifications.

A notification is not sent when:

* the message is outgoing, or the message store already held it (the
  parent integration fires ``meshcore_message`` only when a message is
  received, so stored history is never replayed through it);
* the same text from the same sender reached the same conversation in the
  last ``DUPLICATE_WINDOW`` (a flood packet heard twice);
* a spam rule hides the message;
* the bell is ``mentions`` and the message does not mention the radio by
  the name it advertises or its Home Assistant name, as ``@[Name]`` or ``@Name`` in any letter case (the
  two forms the panel highlights);
* that user has the conversation open on screen in the panel.

Settings belong to the Home Assistant user, on the server, because the
panel may be closed when a message arrives. The panel's own settings live
in each browser and cannot be read here.
"""
from __future__ import annotations

import logging
import re
import time
from collections import OrderedDict
from typing import Any
from urllib.parse import urlencode

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import slugify

from .const import DOMAIN, MESHCORE_DOMAIN
from .spam_filter import get_spam_filter
from .utils import message_sender

_LOGGER = logging.getLogger(__name__)

STORAGE_VERSION = 1
STORAGE_KEY = f"{DOMAIN}.notifications"

LEVEL_OFF = "off"
LEVEL_MENTIONS = "mentions"
LEVEL_ALL = "all"
LEVELS = (LEVEL_OFF, LEVEL_MENTIONS, LEVEL_ALL)

KIND_CONTACT = "contact"
KIND_CHANNEL = "channel"
KINDS = (KIND_CONTACT, KIND_CHANNEL)

# A contact is identified by the first 12 hex characters of its key, the
# same prefix the parent's direct-message events and the panel use.
CONTACT_PREFIX_LEN = 12

# Long enough for a copy of the same message heard again over another path
# or resent by the sender's radio; short enough that someone who sends
# "ok" again a little later still notifies.
DUPLICATE_WINDOW = 20.0  # seconds
_RECENT_LIMIT = 256
PREVIEW_LIMIT = 200  # characters of message text in a notification

PANEL_PATH = "/meshcore-chat"

_BRACKET_MENTION = re.compile(r"@\[([^\]]+)\]")
_WORD_MENTION = re.compile(r"@(\w+)")


def _no_template(text: str) -> str:
    """Keep mesh text from being read as a Home Assistant template.

    Some Home Assistant versions render a notify action's title and
    message as templates. A zero-width space between the two characters
    of ``{{``, ``{%`` and ``{#`` stops that and looks the same.
    """
    return re.sub(r"\{(?=[{%#])", "{\u200b", text)


def conversation_key(entry_id: str, kind: str, ident: str) -> str:
    """The stored key of one conversation of one radio."""
    if kind == KIND_CONTACT:
        ident = ident.lower()[:CONTACT_PREFIX_LEN]
    return f"{entry_id}|{kind}|{ident}"


def key_for_event(data: dict) -> str | None:
    """The conversation key a ``meshcore_message`` event belongs to, or None."""
    entry_id = data.get("entry_id")
    if not entry_id:
        return None
    if data.get("message_type") == "channel":
        idx = data.get("channel_idx")
        if isinstance(idx, bool) or not isinstance(idx, int):
            return None
        return conversation_key(entry_id, KIND_CHANNEL, str(idx))
    prefix = data.get("pubkey_prefix") or ""
    if not isinstance(prefix, str) or len(prefix) < CONTACT_PREFIX_LEN:
        return None
    return conversation_key(entry_id, KIND_CONTACT, prefix)


def mentions_name(text: str, name: str) -> bool:
    """Whether ``text`` mentions ``name`` as ``@[name]`` or ``@name``."""
    wanted = (name or "").strip().casefold()
    if not wanted or not text:
        return False
    for match in _BRACKET_MENTION.finditer(text):
        if match.group(1).strip().casefold() == wanted:
            return True
    return any(m.group(1).casefold() == wanted for m in _WORD_MENTION.finditer(text))


def panel_link(entry_id: str, kind: str, ident: str) -> str:
    """The panel address that opens one conversation."""
    return f"{PANEL_PATH}?{urlencode({'entry': entry_id, 'kind': kind, 'chat': ident})}"


def user_phones(hass: HomeAssistant, user_id: str) -> list[dict[str, str]]:
    """The Home Assistant app phones a user registered, with their notify action.

    The app records the registering user in its config entry; its notify
    action is ``notify.mobile_app_<slug of the phone's name>``.
    """
    phones = []
    for entry in hass.config_entries.async_entries("mobile_app"):
        data = entry.data or {}
        if data.get("user_id") != user_id:
            continue
        name = str(data.get("device_name") or "")
        slug = slugify(name)
        if not slug:
            continue
        phones.append({"service": f"mobile_app_{slug}", "name": name})
    phones.sort(key=lambda p: p["name"].casefold())
    return phones


class ConversationNotifier:
    """Stores each user's bells and sends their notifications."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        # user id -> {"service": str | None, "sender_only": bool,
        #             "bells": {conversation key: level}}
        self._users: dict[str, dict[str, Any]] = {}
        # (user id, conversation key) -> number of open views
        self._viewing: dict[tuple[str, str], int] = {}
        # (conversation key, sender, text) -> time last notified
        self._recent: OrderedDict[tuple[str, str, str], float] = OrderedDict()

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        users = data.get("users") if isinstance(data, dict) else None
        self._users = {}
        for user_id, raw in (users or {}).items():
            if not isinstance(raw, dict):
                continue
            # Bells of a radio that was removed from Home Assistant are
            # dropped, so they do not pile up.
            bells = {
                str(k): v
                for k, v in (raw.get("bells") or {}).items()
                if v in (LEVEL_MENTIONS, LEVEL_ALL)
                and self._hass.config_entries.async_get_entry(str(k).split("|", 1)[0])
                is not None
            }
            service = raw.get("service")
            self._users[str(user_id)] = {
                "service": service if isinstance(service, str) and service else None,
                "sender_only": bool(raw.get("sender_only", False)),
                "bells": bells,
            }

    def _save(self) -> None:
        self._store.async_delay_save(lambda: {"users": self._users}, 1.0)

    def _user(self, user_id: str) -> dict[str, Any]:
        return self._users.setdefault(
            user_id, {"service": None, "sender_only": False, "bells": {}}
        )

    # ── settings ──────────────────────────────────────────────────────

    @callback
    def settings_for(self, user_id: str) -> dict[str, Any]:
        user = self._users.get(user_id) or {}
        return {
            "service": user.get("service"),
            "sender_only": bool(user.get("sender_only", False)),
            "bells": dict(user.get("bells") or {}),
            "phones": user_phones(self._hass, user_id),
        }

    @callback
    def set_settings(
        self,
        user_id: str,
        *,
        service: str | None | type[...] = ...,
        sender_only: bool | None = None,
    ) -> None:
        """Change a user's phone or text setting. ``...`` leaves the phone."""
        user = self._user(user_id)
        if service is not ...:
            if service is not None and service not in {
                p["service"] for p in user_phones(self._hass, user_id)
            }:
                raise ValueError("unknown_phone")
            user["service"] = service
        if sender_only is not None:
            user["sender_only"] = bool(sender_only)
        self._save()

    @callback
    def set_bell(self, user_id: str, key: str, level: str) -> None:
        if level not in LEVELS:
            raise ValueError("invalid_level")
        if level == LEVEL_OFF:
            if user_id in self._users:
                self._users[user_id]["bells"].pop(key, None)
                self._save()
            return
        if not (self._users.get(user_id) or {}).get("service"):
            raise ValueError("no_phone")
        self._users[user_id]["bells"][key] = level
        self._save()

    @callback
    def forget_conversation(self, key: str) -> None:
        """Turn off every user's bell for a conversation that is gone.

        A channel removed from its slot leaves its key behind; without
        this, a later channel in the same slot would notify at the old
        channel's level without anyone choosing that.
        """
        changed = False
        for user in self._users.values():
            if user.get("bells", {}).pop(key, None) is not None:
                changed = True
        if changed:
            self._save()

    # ── open conversations ────────────────────────────────────────────

    @callback
    def add_viewer(self, user_id: str, key: str):
        """Record that a user has a conversation open; returns the undo."""
        pair = (user_id, key)
        self._viewing[pair] = self._viewing.get(pair, 0) + 1
        done = False

        @callback
        def _remove() -> None:
            nonlocal done
            if done:
                return
            done = True
            left = self._viewing.get(pair, 0) - 1
            if left > 0:
                self._viewing[pair] = left
            else:
                self._viewing.pop(pair, None)

        return _remove

    def is_viewing(self, user_id: str, key: str) -> bool:
        return self._viewing.get((user_id, key), 0) > 0

    # ── sending ───────────────────────────────────────────────────────

    def _is_repeat(self, key: str, sender: str, text: str) -> bool:
        now = time.monotonic()
        while self._recent:
            oldest_key, stamp = next(iter(self._recent.items()))
            if now - stamp <= DUPLICATE_WINDOW and len(self._recent) <= _RECENT_LIMIT:
                break
            self._recent.pop(oldest_key)
        seen = (key, sender, text)
        if seen in self._recent:
            return True
        self._recent[seen] = now
        return False

    def _radio_names(self, entry_id: str) -> list[str]:
        """The names people may mention this radio by.

        The name the radio advertises on air comes first; the Home
        Assistant entry name is kept too, since it can differ until the
        entry is reloaded after a rename.
        """
        coord = self._hass.data.get(MESHCORE_DOMAIN, {}).get(entry_id)
        names: list[str] = []
        api = getattr(coord, "api", None)
        for candidate in (getattr(api, "node_name", None), getattr(coord, "name", None)):
            if isinstance(candidate, str) and candidate.strip() and candidate not in names:
                names.append(candidate.strip())
        return names

    async def async_handle_message(self, data: dict, *, newly_stored: bool) -> int:
        """Send the notifications one incoming message calls for.

        Returns how many notifications were sent (for tests and logs).
        """
        if not newly_stored or data.get("outgoing"):
            return 0
        key = key_for_event(data)
        if key is None:
            return 0
        wanting = [
            (user_id, user)
            for user_id, user in self._users.items()
            if user.get("bells", {}).get(key) and user.get("service")
        ]
        if not wanting:
            return 0

        text = str(data.get("message") or data.get("text") or "")
        sender = str(data.get("author") or message_sender(data))
        if self._is_repeat(key, sender, text):
            return 0
        spam_filter = get_spam_filter(self._hass)
        if spam_filter is not None and spam_filter.hidden_for_event(data):
            return 0

        entry_id, kind, ident = key.split("|", 2)
        mentioned = any(mentions_name(text, name) for name in self._radio_names(entry_id))
        is_channel = kind == KIND_CHANNEL
        channel = str(data.get("channel") or f"Channel {ident}")
        link = panel_link(entry_id, kind, ident)

        sent = 0
        for user_id, user in wanting:
            level = user["bells"][key]
            if level == LEVEL_MENTIONS and not mentioned:
                continue
            if self.is_viewing(user_id, key):
                continue
            auth_user = await self._hass.auth.async_get_user(user_id)
            if auth_user is None or not auth_user.is_active:
                continue
            service = user["service"]
            # The phone must still be this user's: a removed phone's name
            # could later be taken by someone else's.
            if service not in {p["service"] for p in user_phones(self._hass, user_id)}:
                _LOGGER.debug("notify.%s is no longer this user's phone; skipped", service)
                continue
            if not self._hass.services.has_service("notify", service):
                _LOGGER.debug("Notify action notify.%s is missing; skipped", service)
                continue
            if user.get("sender_only"):
                title = "MeshCore Chat"
                body = f"New message from {sender}"
            else:
                preview = text if len(text) <= PREVIEW_LIMIT else text[: PREVIEW_LIMIT - 1] + "…"
                title = channel if is_channel else sender
                body = f"{sender}: {preview}" if is_channel else preview
            payload = {
                "title": _no_template(title),
                "message": _no_template(body),
                "data": {
                    "url": link,
                    "clickAction": link,
                    "group": f"meshcore-{slugify(key)}",
                },
            }
            try:
                await self._hass.services.async_call(
                    "notify", service, payload, blocking=False
                )
                sent += 1
            except Exception as ex:  # pragma: no cover - defensive
                _LOGGER.warning("Notification to notify.%s failed: %s", service, ex)
        return sent


def get_notifier(hass: HomeAssistant) -> ConversationNotifier | None:
    """The process-wide notifier, or None before Chat has set up."""
    return hass.data.get(DOMAIN, {}).get("notifier")
