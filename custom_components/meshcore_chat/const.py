"""Constants for the MeshCore Chat companion integration."""
from __future__ import annotations

from typing import Final

# This integration's own domain.
DOMAIN: Final = "meshcore_chat"

# Domain of the upstream meshcore integration we listen to and consume from.
# Used for: filtering binary_sensor entities by their source integration,
# subscribing to events fired on hass.bus, and as the prefix on services
# we call (`meshcore.send_message`, etc.) — never appears in our own
# data namespace, only as a reference to the producer.
MESHCORE_DOMAIN: Final = "meshcore"

# Upstream meshcore config-entry data key for the companion device name.
# Mirrors meshcore-ha/custom_components/meshcore/const.py:CONF_NAME (literal "name").
# Lifted as a literal here to avoid importing from the upstream package, so the
# chat addon stays self-contained for HACS distribution. If meshcore-ha ever
# changes this key, both this constant and our rename-migration logic in
# `ws_set_device_config` break together — see
# `_migrate_entity_ids_name_suffix` and the `name` branch of
# `ws_set_device_config` in ws_api.py.
CONF_NAME_UPSTREAM: Final = "name"

# Upstream meshcore config-entry data key holding the comma-separated
# region-scope allowlist the user maintains in the integration's Global
# Settings. Mirrors meshcore-ha/custom_components/meshcore/const.py:
# CONF_FLOOD_SCOPES (literal "flood_scopes") — same lifted-literal
# rationale as CONF_NAME_UPSTREAM above. The key was added upstream by
# meshcore-dev/meshcore-ha#250 and is absent on older meshcore
# versions; consumers treat absence as "no scopes available".
CONF_FLOOD_SCOPES_UPSTREAM: Final = "flood_scopes"

# Events fired on hass.bus by the upstream meshcore integration that we
# subscribe to from __init__.py.
EVENT_MESHCORE_MESSAGE: Final = "meshcore_message"
EVENT_MESHCORE_DELIVERY_UPDATE: Final = "meshcore_delivery_update"
EVENT_MESHCORE_MESSAGE_SEND_FAILED: Final = "meshcore_message_send_failed"
EVENT_MESHCORE_CONNECTED: Final = "meshcore_connected"
EVENT_MESHCORE_DISCONNECTED: Final = "meshcore_disconnected"

# ─── Storage keys ──────────────────────────────────────────────────────────
# Per-conversation file naming. Distinct from the upstream `meshcore.*` namespace
# to avoid file collisions if a similar feature ever lands in the core integration.
# Substitute the per-entry id and a sanitized entity_id (dots → underscores).
STORAGE_KEY_INDEX: Final = "meshcore_chat.{entry_id}.message_index"
STORAGE_KEY_CONVERSATION: Final = "meshcore_chat.{entry_id}.msgs.{safe_entity_id}"

STORAGE_VERSION: Final = 1

# ─── Message store tunables ────────────────────────────────────────────────
# Per-conversation cap (messages); excess is trimmed FIFO.
DEFAULT_MAX_MESSAGES_PER_CONVERSATION: Final = 500
# Retention window before cleanup_old_messages prunes by timestamp.
DEFAULT_MESSAGE_RETENTION_DAYS: Final = 90
# Debounce window for per-conversation/index disk writes.
MESSAGE_STORE_SAVE_DELAY_SECONDS: Final = 5.0
# Inactivity window before a loaded conversation is evicted from memory.
MESSAGE_STORE_IDLE_EVICTION_SECONDS: Final = 300  # 5 minutes

# Config-entry option keys (read from entry.options with the defaults above).
OPT_MAX_MESSAGES_PER_CONVERSATION: Final = "max_messages_per_conversation"
OPT_MESSAGE_RETENTION_DAYS: Final = "message_retention_days"

# ─── Constants used by the lifted ws_api.py / utils helpers ─────────────────
# HA entity-domain string used by helpers that build entity_ids for binary
# sensors created by the upstream integration. Not the companion's domain.
ENTITY_DOMAIN_BINARY_SENSOR: Final = "binary_sensor"

# Default age (days) at which a neighbor entry is considered stale and
# eligible for cleanup via meshcore_chat/cleanup_stale_neighbors. Mirrors
# the upstream meshcore.const value of the same name; lifted here so the
# companion's ws_api.py can self-import it without coupling to upstream's
# const module.
DEFAULT_STALE_NEIGHBOR_DAYS: Final = 30

# Channel-entity key prefix and message-suffix used by entity_id helpers
# in utils.py. Mirror the upstream values so the entity_ids the helpers
# produce match what the upstream integration registered.
CHANNEL_PREFIX: Final = "channel_"
MESSAGES_SUFFIX: Final = "messages"
