"""MeshCore Chat companion integration for Home Assistant.

Two responsibilities at runtime:

  1. Per-entry message-store backend. Subscribes to events fired by the
     upstream ``meshcore`` integration (``meshcore_message``,
     ``meshcore_delivery_update``, ``meshcore_connected``,
     ``meshcore_disconnected``) and persists each chat message to a
     per-conversation store. Exposes the ``meshcore_chat/*`` WebSocket
     command namespace and an UnreadTracker singleton.

  2. Process-global sidebar panel registration. The Lit/TypeScript
     panel (under ``frontend/``) is served from this integration and
     registered once per HA process; entries beyond the first re-use
     the existing registration. The panel reads message history through
     the WS commands above and *sends* new messages via the upstream
     ``meshcore.send_*`` services — never via this integration.

The hard manifest dependency on ``meshcore`` plus the
config-flow abort guarantee the upstream integration is
present whenever ``async_setup_entry`` runs here.
"""
from __future__ import annotations

import logging
from dataclasses import dataclass
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import ConfigEntryNotReady
from homeassistant.helpers import issue_registry as ir

from .const import (
    DOMAIN,
    EVENT_MESHCORE_CONNECTED,
    EVENT_MESHCORE_DELIVERY_UPDATE,
    EVENT_MESHCORE_DISCONNECTED,
    EVENT_MESHCORE_MESSAGE,
    MESHCORE_DOMAIN,
)
from .channel_scopes import ChannelScopeStore
from .message_store import MessageStore
from .notifications import ConversationNotifier, get_notifier
from .panel import async_register_panel, async_remove_panel
from .spam_filter import SpamFilter, get_spam_filter
from .unread_tracking import EVENT_UNREAD_UPDATED, UnreadTracker
from .utils import (
    enrich_rx_log_entries,
    hoist_flood_scope,
    wildcard_global_allowlisted,
    message_id_for_event,
    message_sender,
)

_LOGGER = logging.getLogger(__name__)


@dataclass
class MeshCoreChatRuntimeData:
    """Per-entry runtime state for the MeshCore Chat companion.

    Stored on ``entry.runtime_data`` (HA Bronze convention, post-2024.6).
    Process-global state (panel registration, WS commands, unread tracker)
    continues to live on ``hass.data[DOMAIN]`` because it is shared across
    config entries — though the companion's config flow is single-instance,
    so in practice there is at most one entry per HA process.
    """

    store: MessageStore


# Type alias for ConfigEntry parameterized with our runtime data shape.
# Lets typecheckers verify ``entry.runtime_data`` is the expected type.
type MeshCoreChatConfigEntry = ConfigEntry[MeshCoreChatRuntimeData]


# ─── Upstream-presence helpers ───────────────────────────────────────────
#
# ``_upstream_meshcore_present`` and ``_sync_upstream_repair_issue`` are
# the canonical readiness/repair surface for the upstream ``meshcore``
# integration. They are intentionally module-level (not nested inside
# ``async_setup_entry``) so that ``ws_api.py`` can back-import
# ``_sync_upstream_repair_issue`` and drive the repair issue from the
# WS-command path (i.e. reactively whenever the chat panel discovers
# upstream is missing or has returned at runtime, not just at HA boot).
#
# The helpers MUST be defined above the ``from .ws_api import ...`` line
# below so the symbol exists on the partially-initialized package when
# ``ws_api.py`` executes its top-level imports during package load.


def _upstream_meshcore_present(hass: HomeAssistant) -> bool:
    """Return True if the upstream meshcore integration has at least one coordinator.

    The companion uses ``hass.data[MESHCORE_DOMAIN]`` as the readiness
    signal — upstream populates that dict on a successful coordinator
    init. Empty dict counts as "not present" (covers the removed-at-
    runtime case where upstream cleaned up its key on unload, as well
    as the never-configured case).
    """
    return bool(hass.data.get(MESHCORE_DOMAIN))


@callback
def _sync_upstream_repair_issue(hass: HomeAssistant) -> None:
    """Create or delete the upstream_meshcore_unavailable repair issue based on state.

    Idempotent — HA dedupes by (domain, issue_id), and async_delete_issue
    on a non-existent issue is a no-op. Safe to call from any code path
    that has just observed the upstream's presence/absence (setup-time
    block in ``async_setup_entry``, WS-command discovery in ``ws_api``).
    """
    if _upstream_meshcore_present(hass):
        ir.async_delete_issue(hass, DOMAIN, "upstream_meshcore_unavailable")
    else:
        ir.async_create_issue(
            hass,
            DOMAIN,
            "upstream_meshcore_unavailable",
            is_fixable=True,
            severity=ir.IssueSeverity.ERROR,
            translation_key="upstream_meshcore_unavailable",
        )


# NOTE: ws_api.py imports ``MeshCoreChatRuntimeData`` and
# ``_sync_upstream_repair_issue`` from this module. Keep this import
# below the dataclass + helper definitions so the symbols exist on the
# partially-initialized package when ws_api.py executes its top-level
# imports during package load. The deliberate-ordering noqa silences the
# E402 module-level-import-not-at-top warning.
from .ws_api import async_register_ws_commands  # noqa: E402


async def async_setup_entry(
    hass: HomeAssistant, entry: MeshCoreChatConfigEntry
) -> bool:
    """Set up MeshCore Chat from a config entry."""
    # Test-before-setup: refuse setup until the upstream meshcore
    # integration has at least one coordinator. The chat companion is
    # useless without it, and HA will retry async_setup_entry
    # automatically when the dependency becomes ready.
    #
    # ConfigEntryNotReady alone is invisible to non-developers — HA
    # surfaces it as a generic "Setup retry" badge with no remediation
    # text. Pair it with a Repairs issue so the user gets a clickable
    # explanation of what to do (install/configure meshcore, or remove
    # meshcore_chat) on the Settings → System → Repairs page.
    if not _upstream_meshcore_present(hass):
        _sync_upstream_repair_issue(hass)
        raise ConfigEntryNotReady(
            "Upstream meshcore integration has no active config entries — "
            "set one up via Settings → Devices & Services."
        )

    # Upstream is back (or never went away) — clear any stale repair
    # issue so the Repairs panel doesn't show a fixed problem.
    _sync_upstream_repair_issue(hass)

    # Initialize the per-entry message store and load its lightweight index.
    store = MessageStore(hass, entry)
    await store.async_load_index()

    # Per-entry runtime state lives on entry.runtime_data (Bronze pattern,
    # post-2024.6). Process-global singletons (panel registration, WS
    # commands, unread tracker) continue to live on hass.data[DOMAIN].
    entry.runtime_data = MeshCoreChatRuntimeData(store=store)

    # Best-effort retention pass at startup. Failures here must not block
    # setup — they are logged and we continue.
    try:
        await store.cleanup_old_messages()
    except Exception as ex:  # pragma: no cover - defensive
        _LOGGER.warning(
            "MessageStore retention cleanup failed at startup: %s", ex
        )

    # Process-global state container — singleton flags + unread tracker.
    bucket = hass.data.setdefault(DOMAIN, {})

    # Process-global: register the sidebar panel exactly once. The panel
    # is not per-entry — the config-flow is single-instance, so in practice
    # this is also one-per-config-entry, but the guard protects against
    # accidental re-registration if that invariant ever changes.
    if not bucket.get("_panel_registered"):
        await async_register_panel(hass)
        bucket["_panel_registered"] = True
        _LOGGER.debug("MeshCore Chat panel registered")

    # Unread tracker is a process-wide singleton (not per-entry) — the
    # frontend identifies conversations by entity_id, which is globally
    # unique across config entries. Stash it on the domain bucket where the
    # WS handlers expect to find it (hass.data[DOMAIN]["unread_tracker"]).
    #
    # ``entry_id`` is wired through so the tracker's persistent
    # ``last_read`` Store key is parametrised. The Store is hydrated
    # synchronously here so handlers reading the cursor map (``get_all_last_read``,
    # ``get_last_read``) on first connect see the persisted state, not
    # an empty dict.
    if "unread_tracker" not in bucket:
        tracker = UnreadTracker(hass, entry.entry_id)
        await tracker.async_load()
        bucket["unread_tracker"] = tracker

    # Per-channel region-scope store is likewise a process-wide singleton.
    # Scopes are keyed inside the store by (upstream meshcore entry_id,
    # channel index), so one instance serves every upstream coordinator on
    # multi-entry setups. Hydrated here so ws_get_channels sees persisted
    # scopes on first connect.
    if "channel_scopes" not in bucket:
        scopes = ChannelScopeStore(hass)
        await scopes.async_load()
        bucket["channel_scopes"] = scopes

    # Spam-filter rules: one process-wide store, keyed inside by the
    # upstream meshcore entry id (each radio has its own rules). Loaded
    # here so the first panel request already sees the saved rules.
    if "spam_filter" not in bucket:
        spam_filter = SpamFilter(hass)
        await spam_filter.async_load()
        bucket["spam_filter"] = spam_filter

    # Conversation bells and phone notifications: one process-wide store
    # of each Home Assistant user's settings.
    if "notifier" not in bucket:
        notifier = ConversationNotifier(hass)
        await notifier.async_load()
        bucket["notifier"] = notifier

    # Register WS commands once (idempotent registration would be ideal but
    # HA's websocket_api raises on duplicate types — guard with a flag on the
    # domain bucket so multiple config entries don't collide).
    if not bucket.get("_ws_registered"):
        async_register_ws_commands(hass)
        bucket["_ws_registered"] = True

    # One-shot detection of the upstream meshcore service surface this
    # companion depends on. Surfaces an INFO line per-process so support
    # requests on degraded behavior (older meshcore) are diagnosable from
    # the HA log without re-running anything.
    if not bucket.get("_service_surface_logged"):
        bucket["_service_surface_logged"] = True
        _LOGGER.info(
            "MeshCore Chat startup — companion-integration services available: "
            "get_contacts=%s get_channels=%s trace=%s",
            hass.services.has_service(MESHCORE_DOMAIN, "get_contacts"),
            hass.services.has_service(MESHCORE_DOMAIN, "get_channels"),
            hass.services.has_service(MESHCORE_DOMAIN, "trace"),
        )

    # Subscribe to upstream meshcore events. ``entry.async_on_unload``
    # tracks each unsub callback and invokes it on unload — no manual
    # listener-list bookkeeping needed.
    entry.async_on_unload(hass.bus.async_listen(
        EVENT_MESHCORE_MESSAGE,
        _make_message_handler(hass, entry.entry_id),
    ))
    entry.async_on_unload(hass.bus.async_listen(
        EVENT_MESHCORE_DELIVERY_UPDATE,
        _make_delivery_update_handler(hass, entry.entry_id),
    ))
    entry.async_on_unload(hass.bus.async_listen(
        EVENT_MESHCORE_CONNECTED,
        _make_connection_state_handler(hass, entry.entry_id, connected=True),
    ))
    entry.async_on_unload(hass.bus.async_listen(
        EVENT_MESHCORE_DISCONNECTED,
        _make_connection_state_handler(hass, entry.entry_id, connected=False),
    ))

    # Re-run retention cleanup when options change (per-conversation cap
    # is read lazily on each save and needs no listener; retention days
    # do because the prune pass only runs at startup otherwise).
    entry.async_on_unload(entry.add_update_listener(_async_options_updated))

    _LOGGER.info(
        "MeshCore Chat configured for entry %s (%d conversations indexed)",
        entry.entry_id,
        len(store.get_message_index()),
    )
    return True


async def async_unload_entry(
    hass: HomeAssistant, entry: MeshCoreChatConfigEntry
) -> bool:
    """Tear down a config entry.

    Event-bus subscriptions and the options-update listener registered in
    ``async_setup_entry`` were attached via ``entry.async_on_unload`` —
    HA invokes their unsub callbacks itself as part of the unload pipeline,
    so no manual listener loop is required here.
    """
    runtime = entry.runtime_data
    if isinstance(runtime, MeshCoreChatRuntimeData):
        await runtime.store.async_unload()

    # Flush any pending debounced last-read save before tearing down
    # process-global state. The tracker is a singleton across entries,
    # so flushing here covers the multi-entry case as well — a no-op
    # when no debounce is pending. Without this, a `mark_read` followed
    # immediately by HA stop could lose the cursor snapshot inside the
    # 2 s debounce window.
    bucket = hass.data.get(DOMAIN, {})
    tracker = bucket.get("unread_tracker")
    if tracker is not None:
        await tracker._flush()

    # If this was the last config entry, drop the process-global state
    # too (panel registration, UnreadTracker counts). hass.config_entries
    # still includes the entry being unloaded at this point, so exclude
    # it explicitly when checking for siblings.
    other_entries = [
        e for e in hass.config_entries.async_entries(DOMAIN)
        if e.entry_id != entry.entry_id
    ]
    if not other_entries:
        if bucket.get("_panel_registered"):
            await async_remove_panel(hass)
            bucket.pop("_panel_registered", None)
            _LOGGER.debug("MeshCore Chat panel removed (last entry unloaded)")
        # WS commands live for the lifetime of the HA process — there's
        # no public unregister API. _ws_registered stays so a subsequent
        # async_setup_entry doesn't try to re-register and trip HA's
        # duplicate-registration error.
        #
        # UnreadTracker stays as the same instance (its closures may be
        # referenced by live WS handlers and the bus subscription) but
        # its in-memory counts are cleared so a re-added entry starts
        # fresh rather than inheriting stale counts from the previous
        # entry. ``clear()`` deliberately preserves the persistent
        # ``_last_read`` map — cursors survive reload so the user doesn't
        # lose read positions on routine integration restarts.
        if tracker is not None:
            tracker.clear()

    return True


# ─── event handlers ─────────────────────────────────────────────────────


def _store_message_id(payload: dict) -> str | None:
    """Best-effort extraction of a stable message id from the event payload.

    Upstream events use the ``id`` field once a message has been written
    via the SDK helper; older paths use ``send_id`` (outgoing) or rely on
    the receiver computing the deterministic SHA-256 id (timestamp|sender|text).
    We accept either explicit field if present; we deliberately do NOT
    recompute the deterministic id here because it requires the upstream
    helper and we want to avoid duplicating that surface in the companion.
    """
    msg_id = payload.get("id") or payload.get("message_id") or payload.get("send_id")
    return str(msg_id) if msg_id else None


def _make_message_handler(hass: HomeAssistant, entry_id: str):
    """Return a listener that persists incoming/outgoing meshcore_message events."""

    async def _handle(event: Event) -> None:
        store = _resolve_store(hass, entry_id)
        if store is None:
            return

        data = event.data or {}
        entity_id = data.get("entity_id")
        if not entity_id:
            # Without an entity_id we don't know which conversation to write
            # to. The upstream meshcore integration always sets this; bail
            # quietly rather than scanning.
            return

        # Without an explicit id, fall back to a synthetic id from the event
        # tuple, hashed the same way the frontend's generateId() in
        # message-parser.ts does — sha256(f"{timestamp}|{sender}|{message}")[:12].
        # This matters for live-bubble dedup: the panel renders an "rt_"
        # bubble immediately on the meshcore_message event using its own
        # hash, and reconciles against stored ids on the next fetch. If the
        # stored id is anything other than that exact 12-hex digest, the rt_
        # bubble cannot be matched and stays alongside the fetched copy →
        # duplicate bubbles until the message-store is rebuilt (e.g. on
        # conversation switch). The spam filter's live check keys its cache
        # on the same id (``message_id_for_event``).
        msg_id = message_id_for_event(data)

        # Build the stored record from whatever fields the event carries.
        # Missing fields like hop_count and snr are simply not present in
        # the dict.
        record: dict[str, Any] = {
            "id": msg_id,
            "sender": message_sender(data),
            "text": data.get("message") or data.get("text") or "",
            "timestamp": data.get("timestamp", ""),
            "message_type": data.get("message_type", ""),
            "outgoing": bool(data.get("outgoing", False)),
        }
        # Optional metadata — copy through only if present.
        for k in (
            "channel",
            "channel_idx",
            "pubkey_prefix",
            "receiver_name",
            "rx_log_data",
            "repeater_count",
            "hop_count",
            "snr",
            "ack_received",
            "send_id",
            "delivery_status",
            "entry_id",
            "repeats_observable",
            "collecting",
            "author",
            "signature",
        ):
            if k in data:
                record[k] = data[k]

        # Backfill path_nodes/hop_count on rx_log entries — the upstream
        # coordinator this companion consumes emits `path` + `path_len` but
        # not the convenience fields the frontend reads.
        if record.get("rx_log_data"):
            enrich_rx_log_entries(record["rx_log_data"])
            # Mirror the store's scope hoist so a channel message that
            # already carries rx_log_data at fire time shows its inbound
            # region scope immediately (the late RX_LOG correlation patch
            # re-hoists via MessageStore.update_message_rx_data).
            hoist_flood_scope(record, wildcard_global_allowlisted(hass, data.get("entry_id")))

        # Route-popup synth for DMs. Channel messages get per-repeater rx_log_data
        # arrays via the upstream RX_LOG correlation pass; DMs don't — they
        # carry hop_count + snr at the top level of the event payload (added
        # by upstream PR #215). The frontend's
        # message-bubble route popup keys off rx_log_data, so synthesize a
        # single-entry array from the top-level fields when only those are
        # present. The frontend then renders the popup as if it were a 1-entry
        # rx_log; no frontend changes needed.
        if record.get("hop_count") is not None and not record.get("rx_log_data"):
            synth: dict[str, Any] = {"hop_count": record["hop_count"], "synthesized": True}
            # Skip None values — the upstream event payload sometimes carries
            # snr/rssi as None rather than omitting them, and the frontend
            # renders "RSSI: null" if we pass them through unconditionally.
            if record.get("snr") is not None:
                synth["snr"] = record["snr"]
            if record.get("rssi") is not None:
                synth["rssi"] = record["rssi"]
            record["rx_log_data"] = [synth]

        # Transmission and repeat observation are separate states.
        if record["outgoing"]:
            ack = data.get("ack_received")
            record.setdefault(
                "delivery_status",
                "delivered" if ack is True else "sent",
            )
        else:
            record.setdefault("delivery_status", "sent")

        newly_stored = await store.store_message(entity_id, record)

        # Inbound (non-outgoing) messages may have advanced the unread
        # count for this conversation. Compute the new derived count
        # from the store + persistent cursor and fire
        # EVENT_UNREAD_UPDATED with the new count attached so the
        # panel's `_loadUnreadCounts` round-trip sees the updated value
        # on refetch. This replaces the prior
        # `tracker.mark_unread(entity_id)` call. The derivation reads
        # from `store` (which has just been written to via
        # `store.store_message` above) so the count reflects the post-
        # write state. Eliminates the desync class where the in-memory
        # counter reset on HA restart while the persistent cursor
        # survived.
        if not record["outgoing"]:
            tracker = hass.data.get(DOMAIN, {}).get("unread_tracker")
            if tracker is not None:
                cursor = tracker.get_last_read(entity_id)
                # Hidden messages do not count as unread.
                spam_filter = get_spam_filter(hass)
                if spam_filter is not None and spam_filter.applies_to(entity_id):
                    new_count = await spam_filter.async_count_unread(
                        store, entity_id, cursor
                    )
                else:
                    new_count = await store.count_unread_after(entity_id, cursor)
                hass.bus.async_fire(
                    EVENT_UNREAD_UPDATED,
                    {"entity_id": entity_id, "unread_count": new_count},
                )

        # Phone notifications for conversations with a bell. A failure
        # here must never stop the message from being stored or counted.
        notifier = get_notifier(hass)
        if notifier is not None and not record["outgoing"]:
            try:
                await notifier.async_handle_message(
                    data, newly_stored=newly_stored is not False
                )
            except Exception:  # pragma: no cover - defensive
                _LOGGER.exception("Conversation notification failed")

    return _handle


def _make_delivery_update_handler(hass: HomeAssistant, entry_id: str):
    """Return a listener that applies meshcore_delivery_update to a stored message.

    If ``entity_id`` is missing on the event (older event format), fall
    back to an all-conversations scan to locate the message by id.
    """

    async def _handle(event: Event) -> None:
        store = _resolve_store(hass, entry_id)
        if store is None:
            return

        data = event.data or {}
        msg_id = _store_message_id(data)
        if not msg_id:
            return

        # Progressive updates are intermediate enrichment fired from
        # handle_outgoing_message's collection passes — they carry rx_log
        # data accumulated so far but never carry an authoritative
        # delivery_status. If we computed a status from a progressive
        # event we'd downgrade an already-"sent" message back to "pending"
        # and the bubble would flip to "Waiting…" mid-flight. So for
        # progressive events, only the rx_log/repeater_count fields are
        # written; delivery_status is left to whatever the final
        # EVENT_MESHCORE_MESSAGE established.
        progressive = bool(data.get("progressive"))

        explicit_status = data.get("delivery_status")
        if explicit_status:
            status = explicit_status
        elif progressive:
            status = None  # don't touch
        else:
            status = "delivered" if data.get("ack_received") is True else ("sent" if data.get("message_type") in ("channel", "direct", "dm") else None)

        kwargs: dict[str, Any] = {}
        for k in ("rx_log_data", "repeater_count", "ack_received", "repeats_observable", "collecting"):
            if k in data:
                kwargs[k] = data[k]

        if "progressive" in data:
            kwargs["collecting"] = progressive

        # Enrich rx_log entries (path_nodes/hop_count derived from path/path_len)
        # before any persistence so updates and the rx_log mirror stay aligned
        # with what _make_message_handler writes.
        if "rx_log_data" in kwargs and kwargs["rx_log_data"]:
            enrich_rx_log_entries(kwargs["rx_log_data"])

        entity_id = data.get("entity_id")
        if entity_id:
            await store.update_message_delivery(entity_id, msg_id, status, **kwargs)
        else:
            await store.update_message_delivery_any(msg_id, status, **kwargs)

    return _handle


def _make_connection_state_handler(
    hass: HomeAssistant, entry_id: str, *, connected: bool
):
    """Return a listener for meshcore_connected / meshcore_disconnected.

    The store does not currently persist node connection state — the panel
    surfaces it from binary_sensor entity state. This handler is a hook
    point for future use (e.g. inserting system messages into a
    conversation timeline). For now it is a no-op stub that exists so the
    subscription is in place and any future behavior change does not
    require an integration restart.
    """

    @callback
    def _handle(event: Event) -> None:
        _LOGGER.debug(
            "meshcore_%sconnected received (entry %s); no action taken",
            "" if connected else "dis",
            entry_id,
        )

    return _handle


def _resolve_store(hass: HomeAssistant, entry_id: str) -> MessageStore | None:
    """Look up the MessageStore for an entry, defensively."""
    entry = hass.config_entries.async_get_entry(entry_id)
    if entry is None or not isinstance(entry.runtime_data, MeshCoreChatRuntimeData):
        return None
    return entry.runtime_data.store


async def _async_options_updated(
    hass: HomeAssistant, entry: MeshCoreChatConfigEntry
) -> None:
    """Handle options-flow updates without requiring an HA restart.

    Retention values are read lazily from ``entry.options`` on each
    MessageStore call, so per-conversation caps take effect immediately
    on the next save. The retention-window threshold, however, is only
    applied during ``cleanup_old_messages`` — re-run it now so a tighter
    retention window prunes immediately rather than at next HA startup.
    """
    store = _resolve_store(hass, entry.entry_id)
    if store is None:
        return
    try:
        await store.cleanup_old_messages()
    except Exception as ex:  # pragma: no cover - defensive
        _LOGGER.warning("Options-update retention pass failed: %s", ex)
