"""Utility helpers for the MeshCore Chat companion integration.

Lifted minimally from the upstream meshcore integration's `utils.py` — only
the two helpers `ws_api.py` references at module load. The companion's helper
intentionally references MESHCORE_DOMAIN (the upstream meshcore domain)
when building entity_ids, because the entities being addressed live under
the upstream integration's namespace, not the companion's.

If the companion grows to need more of the upstream `utils.py` surface
(e.g. `parse_rx_log_data`, `decrypt_channel_message`), copy them here
with a similar minimal-import treatment rather than adding a hard import
on the upstream module.
"""
from __future__ import annotations

import hashlib
import logging

from homeassistant.core import HomeAssistant
from homeassistant.util import slugify

from .const import CONF_FLOOD_SCOPES_UPSTREAM, MESHCORE_DOMAIN

_LOGGER = logging.getLogger(__name__)


def sanitize_name(name: str) -> str:
    """Convert a name to a format safe for entity IDs.

    Mirrors upstream `meshcore.utils.sanitize_name` exactly so entity_ids
    constructed here match what the upstream integration registered.
    """
    return slugify(name.lower() if name else "")


def format_entity_id(
    domain: str, device_name: str, entity_key: str, suffix: str = ""
) -> str:
    """Format a consistent entity ID.

    The first name part is the *upstream* MeshCore domain ("meshcore"), not
    the companion's DOMAIN ("meshcore_chat"). The entity being identified
    was registered by the upstream integration, so its entity_id begins
    with `<entity_domain>.meshcore_<device>_<key>...`. Using the companion
    DOMAIN here would produce IDs that don't match anything in the
    registry.

    Args:
        domain: Entity domain (e.g. 'binary_sensor', 'sensor').
        device_name: Device name fragment (already sanitized by caller).
        entity_key: Entity-specific identifier.
        suffix: Optional suffix.

    Returns:
        Formatted entity ID like `binary_sensor.meshcore_<device>_<key>_<suffix>`.
    """
    if not domain or not entity_key:
        _LOGGER.warning("Missing required parameters for entity ID formatting")
        return ""

    # Build the entity name parts (everything after the entity domain).
    # Filter out empty strings to prevent double underscores.
    name_parts = [
        part for part in [MESHCORE_DOMAIN, device_name, entity_key, suffix] if part
    ]
    entity_name = "_".join(name_parts).replace("__", "_")
    return f"{domain}.{sanitize_name(entity_name)}"


def enrich_rx_log_entries(rx_log_data):
    """Backfill ``path_nodes`` and ``hop_count`` on rx_log entries.

    The upstream coordinator this companion consumes builds
    rx_log_entry dicts with ``path`` (hex string) and ``path_len`` (int)
    but omits two convenience fields the frontend relies on
    (``path_nodes`` — the per-node split — and ``hop_count`` — an
    alias for ``path_len``). The companion frontend's bubble code reads
    ``path_nodes`` and ``hop_count``; without enrichment it falls
    through to the "0 hops" fallback even when a real path exists.

    Derive those fields here so the stored record matches the
    schema the frontend expects. Per-hop width is taken from the
    propagated protocol field ``path_hash_size`` when present; otherwise
    it is derived from ``len(path) / path_len`` (a flood path is
    uniform-width per packet), falling back to 1 byte (2 hex chars) per
    node only when neither source is usable.

    Mutates entries in place. Returns the list (or whatever was passed).
    Returns True if any entry was modified — callers can use this to
    decide whether to mark backing storage dirty.
    """
    if not rx_log_data:
        return False
    changed = False
    for entry in rx_log_data:
        if not isinstance(entry, dict):
            continue
        if "path_nodes" not in entry and entry.get("path"):
            raw = entry["path"]
            # Per-hop width in hex chars. A flood path is uniform-width
            # per packet (originator-stamped), so
            # one width describes the whole path. Prefer the protocol
            # field path_hash_size (propagated from meshcore-ha). If
            # absent (entries fired before that fix, or any path lacking
            # it), derive it: path_len is the hop count and len(raw)//2
            # the byte count, so bytes-per-hop is their ratio. Fall back
            # to 1 byte/hop only when neither source is usable.
            hs = entry.get("path_hash_size")
            if hs:
                n = max(hs * 2, 2)
            else:
                path_len = entry.get("path_len") or entry.get("hop_count")
                byte_len = len(raw) // 2
                if path_len and byte_len % path_len == 0:
                    n = (byte_len // path_len) * 2
                else:
                    n = 2
            entry["path_nodes"] = [raw[i:i + n] for i in range(0, len(raw), n)]
            changed = True
        if "hop_count" not in entry and "path_len" in entry:
            entry["hop_count"] = entry["path_len"]
            changed = True
    return changed


def parse_flood_scope_allowlist(raw: object) -> tuple[list[str], bool]:
    """Parse the upstream integration's comma-separated flood-scope
    allowlist into ``(named_region_scopes, wildcard_present)``.

    ``'#'`` and blank entries are sentinels/noise (skipped); ``'*'`` is the
    global wildcard — returned as the boolean, never in the named list.
    Shared by ``ws_get_flood_scopes`` (the dialog's scope picker) and the
    inbound-label self-derive so the two cannot drift.
    """
    scopes: list[str] = []
    has_global = False
    if isinstance(raw, str):
        for part in raw.split(","):
            name = part.strip()
            if not name or name == "#":
                continue
            if name == "*":
                has_global = True
                continue
            scopes.append(name)
    return scopes, has_global


def entry_flood_scopes(config_entry) -> tuple[list[str], bool]:
    """Read current options, retaining explicit clearing and older data."""
    options = getattr(config_entry, "options", {}) or {}
    raw = options.get(CONF_FLOOD_SCOPES_UPSTREAM) if CONF_FLOOD_SCOPES_UPSTREAM in options else config_entry.data.get(CONF_FLOOD_SCOPES_UPSTREAM, "")
    return parse_flood_scope_allowlist(raw)


def wildcard_global_allowlisted(hass: HomeAssistant, entry_id: str | None = None) -> bool:
    """Read one radio's global-label preference; ambiguous radios opt out."""
    coordinators = hass.data.get(MESHCORE_DOMAIN) or {}
    if entry_id is not None:
        coordinator = coordinators.get(entry_id)
    else:
        candidates = [c for c in coordinators.values() if getattr(c, "config_entry", None) is not None]
        coordinator = candidates[0] if len(candidates) == 1 else None
    entry = getattr(coordinator, "config_entry", None)
    return entry_flood_scopes(entry)[1] if entry is not None else False


def message_sender(data: dict) -> str:
    """Use the sender identity when the advertised name is unavailable."""
    return str(data.get("sender_name") or data.get("sender") or data.get("pubkey_prefix") or data.get("contact_public_key") or "Unknown")


def message_id_for_event(data: dict) -> str:
    """Return the id a ``meshcore_message`` event's message is stored under.

    An explicit ``id``, ``message_id`` or ``send_id`` wins. Otherwise the id
    is the first 12 hex characters of SHA-256 over
    ``f"{timestamp}|{sender}|{text}"``, the same scheme the panel's
    ``generateId()`` in ``message-parser.ts`` uses, so a live bubble and
    its stored copy share one id.
    """
    explicit = data.get("id") or data.get("message_id") or data.get("send_id")
    if explicit:
        return str(explicit)
    text = data.get("message") or data.get("text") or ""
    raw = f"{data.get('timestamp', '')}|{message_sender(data)}|{text}"
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:12]


def derive_flood_scope(
    rx_log_data, wildcard_global: bool = False
) -> tuple[str | None, bool | None]:
    """Derive one ``(flood_scope, region_scope)`` for a message from its
    per-repeater rx_log entries.

    Stock upstream meshcore-ha stamps each rx_log entry of a received
    channel message with ``region_scope`` (``route_type == 0`` — True when
    the flood carried a transport region code) and, for a transport-scoped
    flood, a ``flood_scope`` region name (via ``match_flood_scope``). It
    does *not* supply a label for an unscoped/global flood. All
    per-repeater entries of one received message describe the same packet,
    so they share one scope — this returns the first entry's values.

    When the entries describe an explicit global flood (``region_scope`` is
    ``False``) with no upstream-supplied ``flood_scope`` and the caller
    passes ``wildcard_global=True`` (the user allowlisted ``'*'``), the
    "all regions" label ``'*'`` is synthesized here. ``'*'`` is a
    presentation label local to this panel, not a wire/protocol value
    (the firmware transmits a global flood as a plain ``FLOOD``); deriving
    it from the protocol fact (``region_scope``) is why this consumer owns
    the label rather than the integration. The gate is ``region_scope is
    False`` (explicit global), never ``None`` (DM / no rx scope), so DMs
    and unscoped-info messages stay unlabelled.

    Returns ``(None, None)`` when no entry carries the fields: DMs,
    synthesized route entries, or messages received before the integration
    stamped scope.
    """
    if not rx_log_data:
        return None, None
    flood_scope: str | None = None
    region_scope: bool | None = None
    for entry in rx_log_data:
        if not isinstance(entry, dict):
            continue
        if flood_scope is None and entry.get("flood_scope") is not None:
            flood_scope = entry["flood_scope"]
        if region_scope is None and entry.get("region_scope") is not None:
            region_scope = entry["region_scope"]
    if flood_scope is None and region_scope is False and wildcard_global:
        # Global/unscoped flood (a plain FLOOD, route_type 1 -> region_scope
        # False). Stock upstream meshcore-ha supplies no flood_scope for this
        # case (only named regions, via match_flood_scope); '*' is this
        # panel's label for "all regions", applied only when the user
        # allowlisted '*'.
        flood_scope = "*"
    return flood_scope, region_scope


def hoist_flood_scope(message: dict, wildcard_global: bool = False) -> bool:
    """Hoist ``flood_scope``/``region_scope`` from a message's rx_log_data
    to top-level record fields the frontend reads.

    Channel-message scope is delivered per-repeater inside ``rx_log_data``,
    which is frequently correlated and patched in *after* the bubble first
    renders. Hoisting one value to the top of the record (the same place
    ``repeater_count`` is kept correct) lets the panel show the scope
    without re-deriving from the per-repeater array. ``wildcard_global`` is
    forwarded to ``derive_flood_scope`` so an explicit global flood can be
    labelled ``'*'`` when the user allowlisted it. No-op when the message
    carries no rx_log scope (the fields stay absent). Mutates ``message``
    in place; returns True if anything changed.
    """
    flood_scope, region_scope = derive_flood_scope(
        message.get("rx_log_data"), wildcard_global
    )
    changed = False
    if flood_scope is not None and message.get("flood_scope") != flood_scope:
        message["flood_scope"] = flood_scope
        changed = True
    if region_scope is not None and message.get("region_scope") != region_scope:
        message["region_scope"] = region_scope
        changed = True
    return changed
