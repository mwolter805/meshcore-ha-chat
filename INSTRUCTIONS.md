# Using MeshCore Chat

The MeshCore Chat interface should be intuitive for common tasks; this document mostly covers dialogs (accessed by clicking gear icons, etc.) and integration functions that might not be as easy to find or understand.

These instructions are a walkthrough of the administrative tasks the panel is built for, plus the operational gotchas worth knowing in advance. Assumes you've already followed the install steps in [README.md](./README.md) and the **MeshCore Chat** entry is in your sidebar.

If you're brand new to MeshCore itself, [meshcore.io](https://meshcore.io) is the friendlier landing page; [docs.meshcore.io](https://docs.meshcore.io) is the protocol-and-firmware reference.

---

## Quick start

The panel lives in the HA sidebar under **MeshCore Chat**. It opens to the **Chat** tab; three more tabs sit along the top header: **Devices**, **Nodes**, **Settings**.

- **Chat** — channels, DMs, message history, cross-conversation search, and per-message route popups (click any message bubble for Copy / Reply, plus the route metadata: hop sequence, SNR, RSSI, and exact receive timestamp).
- **Devices** — one short row for every managed repeater and client. Open a row to see its sensor card and the **Flood Advert** and **Sync Clock** buttons. The gear menu holds **Issue Command**, **Reboot Device** and, on repeaters, **Start OTA Update**.
- **Nodes** — full network discovery view. Every node the companion has heard, filterable by Added vs Discovered and by node type.
- **Settings** — your companion's profile, radio configuration, location source, identity, and a local Issue Command launcher. The companion card shows the same rich sensor tiles managed devices get (battery, signal, radio activity, message counts) plus a diagnostics table — but only once you enable **Self Diagnostics** in the upstream meshcore integration's options (it's off by default; the tiles self-hide until then). Those entities are created by the upstream integration; the chat panel only renders them. The **Chat** card at the bottom sets the chat order: **Latest activity** (the default) lists channels, then direct messages, each with the newest messages first, and **Fixed order** keeps the order the radio gives. The same card has **Message time**: **Time since** (the default, such as "2h") or **Clock time** (the hour and minute today, and the date too for older messages). It also has **Show hop count**, off by default, which adds the fewest hops a received message took, such as "2 hops", to the line under it. A direct message shows its count only when it is above 0. Each browser and the phone app keep their own choices.

The header carries a device switcher (when more than one upstream `meshcore` config entry is present) plus a connection status indicator. If the badge says **Offline**, the companion radio isn't talking to HA — fix that in the upstream integration before the chat panel can do anything useful.

---

## Permissions

Most of the panel is usable by any authenticated Home Assistant user — reading messages, viewing sensor history, browsing the Nodes tab, opening dialogs, and searching all work without elevated privileges.

The actions below are restricted to users with **administrator** rights on your HA instance (Settings → People → Users → click user → toggle **Administrator**). If a non-admin user triggers one of these, the WebSocket call returns an `unauthorized` error envelope and the panel shows an error toast — no change is made.

**Admin-only actions:**

| Where in the panel | Action |
|---|---|
| Settings → radio configuration | Change TX power, frequency, bandwidth, spreading factor, coding rate, path-hash mode |
| Settings → device profile | Rename the companion · change location source |
| Settings → Key Management | Regenerate identity · Import identity |
| Companion → Issue Command | Send any command to the local companion |
| Devices tab → gear menu → Issue Command | Send any command to a managed remote device |
| Manage → Contacts | Add / Remove · Clear Discovered |
| Nodes tab and its node details window | Add Contact · Remove Contact · Remove from discovered list · Clear Stale (these buttons are hidden from other users) |
| Settings → Spam filter, and a message's **Hide this sender** | Add, switch off, switch on or delete spam rules |
| Manage → Channels | Add / Edit / Remove (incl. channel-key changes) |
| Devices → neighbor table | Remove neighbor |
| Node detail → Trace | Run a path trace (sends packets, costs mesh airtime) |

This is enforced at the WebSocket layer, not just the UI — a hand-crafted WS request from a non-admin user is rejected the same way.

---

## Common tasks

### Adding a contact (Discovered → Added)

A contact is **Discovered** as soon as the companion hears its advertisement on the air. It becomes **Added** when you tell the companion to keep it in its on-device contact list — at which point you can DM it, trace a path to it, and the companion will continue to maintain a route to it.

To promote one:

1. Open the **Chat** tab.
2. Click **Manage** gear icon in the top-right of the conversation list.
3. Switch to the **Contacts** sub-tab in the dialog.
4. Use the filter chips to narrow to **Discovered**, optionally **Repeaters** or **Clients**.
5. Find the node — sort by Last heard or type the name in the search box.
6. Click **Add** on its row.

The Discovered → Added flip happens on the device, not just in HA. Other peers learn about your additions implicitly via mesh advertising; you don't need to coordinate with anyone.

To go the other way, click **Remove** on an Added contact's row in the same dialog. The contact comes off the device's contact list immediately, but **the conversation tile and its message history stay in the Chat sidebar until the upstream `meshcore` integration is restarted** — that's because the underlying `binary_sensor.meshcore_<name>_messages` entity isn't auto-deleted on contact removal. Restart the integration (Settings → Devices & Services → MeshCore → ⋮ → Reload) to clear the stale tile. The contact stays Discovered as long as the companion keeps hearing it; if it falls quiet for long enough you can clear it from the **Nodes** tab via **Clear Stale**.

The same flow is available from the **Nodes** tab: click any Discovered node tile, then **Add Contact** in the detail dialog.

### Removing one discovered node

Your radio hears nodes from far away, and they fill the Discovered list. You can take one of them off the list:

1. Open the **Nodes** tab and click the node.
2. At the bottom of the window, click **Remove from discovered list**.
3. Click **Yes, remove**.

The node leaves the list of the radio you have selected at the top. It comes back if your radio hears it again. Your radio's own contact list is not changed. Only administrators see this button, and it is not shown for Added contacts. To clear many old nodes at once, use **Clear Stale** on the Nodes tab.

### Adding / removing channels

MeshCore channels are slot-based — each slot has an index, a name, and a shared key derived from the name (or supplied manually).

**Add or update a channel:**

1. **Chat** tab → **Manage** → **Channels** sub-tab.
2. Click **Add channel** (or click the row of an existing one to edit).
3. Pick a free slot index and a name. Leave **Auto key** ticked unless you have a reason to type a key by hand — auto-derivation matches what other clients do by default.
4. Click **Save**.

**Remove a channel:**

1. Same dialog.
2. Find the channel row and click **Remove**.

The change takes effect on the radio immediately. Other panels and other connected clients refresh on the next event tick.

### Searching messages across conversations

Click the magnifying-glass icon in the Chat tab header (near the **Manage** gear) to open the cross-conversation message search. Type a query and the dialog returns matching messages from any stored conversation, with optional from / to date filters. Click any result to jump directly to that conversation at the matching message. Results are ranked by recency.

### Hiding spam

Spam rules hide unwanted messages in the panel. They do not delete anything, and they do not block anything on the radio. Each radio has its own rules, and everyone who uses the panel sees the same rules. Only an administrator can change them.

- **Hide one sender.** Tap a message, then tap **Hide this sender**. Every message from that exact name is hidden, old and new.
- **Hide by a pattern.** Open **Settings → Spam filter**. Pick **Message text** or **Sender name**, type a pattern, and tap **Add rule**. A pattern is a regular expression, a small search language. For example, `crypto|airdrop` hides any message that contains "crypto" or "airdrop". Capital letters do not matter.
- **See hidden messages.** In a chat, tap the eye button beside the search button. A dot on it means this chat has hidden messages. They show up dimmed. The button turns off again when you open another chat or reload the page.
- **Bring messages back.** On the Spam filter card, tap **Switch off** or **Delete** on a rule. Its messages come back right away.

Your own messages are never hidden. Hidden messages do not count as unread, do not move a chat to the top of the list, and are left out of search unless the eye button is on.

Some patterns are refused to keep Home Assistant fast: patterns over 200 characters, patterns with large repeat counts such as `{1000}` or many `+`, and the `x` flag. A radio can have up to 50 rules. If a rule keeps taking too long to check, Chat pauses it and marks it **Paused** on the card. Tap **Switch on** to try it again.

### Sending commands to your companion

The **Settings** tab has an Issue Command launcher near the bottom. Use it for anything that doesn't have a dedicated UI surface — querying internal state, prodding the radio, exporting logs, etc.

1. **Settings** tab.
2. Scroll to the **Issue Command** section.
3. Pick a category from the left (Device Management, Device Info, Channel Management, etc.).
4. Pick a command. The right-hand panel populates the parameter form.
5. Fill in any required fields and click **Run**.
6. The response appears below the form. For commands that return JSON, the dialog renders the structure; for plain-text responses, the raw string.

The command set comes straight from the meshcore SDK — anything `mesh_core.commands.<method>` exposes is reachable here.

### Opening a device card

The **Devices** tab shows one short row for each repeater and client: its name, its type and whether it is online. Click a row (or tab to it and press Enter) to open its card with the sensors, graphs, neighbors and buttons. Click the row again to close it. You can open as many cards as you like. On a phone the row shows only the icon for the type (a radio-wave icon for a repeater, a phone icon for a client), and the uptime is inside the opened card.

Your browser remembers which cards you opened, so they stay open after a reload. Each browser and the phone app remembers its own. If your radio manages only one device, its card starts open.

A small orange **Update** label on a closed row means new firmware is ready for that repeater. Open the card to read the full notice.

On a wide screen the gear icon sits on the row. On a phone it is inside the opened card.

### Sending commands to a managed repeater/client

Repeaters and remote clients have their own CLI surface, accessed by sending login + command over the air. The Devices tab wires this into a per-card menu.

1. **Devices** tab.
2. Click the gear icon on the repeater's row (on a phone, open the card first; the gear is inside it).
3. **Issue Command**.
4. Same picker UI as the local launcher, but the catalogue is the **remote** command set (different shape from local because it goes through the firmware's CLI parser, not the SDK).
5. **Run**.

The companion will log in to the repeater first (using the password from the upstream `meshcore` integration's repeater config) and then fire the command. The response shows up in the dialog. If the repeater is offline, the command times out — there's no acknowledgement that the device received it, only that the radio sent it.

Two common jobs also have their own buttons on the card itself: **Flood Advert** and **Sync Clock**. **Reboot** and **Start OTA Update** are in the gear menu. Use those instead of digging through the command catalogue when they fit.

### Changing radio settings on the companion

The companion's radio parameters — TX power, frequency, bandwidth, spreading factor, coding rate, and path hash mode — are edited together as a form on the **Settings** tab.

1. **Settings** tab.
2. Scroll to the **Radio** section.
3. Edit any of the input fields: TX Power (dBm), Frequency (MHz), Bandwidth (kHz), Spreading Factor, Coding Rate, Path hash mode.
4. Click **Apply Radio Settings** at the bottom of the section.

> **Important:** changes to any of these radio settings might not go live until the companion radio reboots. See [Operational warnings](#operational-warnings) below.

### Tracing a path to a node

A trace measures the round-trip time and per-hop SNR to a target node, optionally over a specific path.

**From the Nodes tab** (most common):

1. **Nodes** tab.
2. Click the target node.
3. **Trace** in the detail dialog.
4. Pick the path type in the trace dialog:
    - **Discover** — the companion runs flood path discovery and traces over whatever route comes back. This is what you want 90% of the time.
    - **Select repeaters (default)** — search for or select the repeaters that are in the path to your desired target. Be sure to arrange the repeaters in the correct order in the path section.
    - **Enter path** — type the comma-separated hex hop sequence by hand (e.g. `86,AE`). Reach for this when you know the route should work but flood discovery isn't returning a usable result — for example, an intermediate repeater is reachable but doesn't reply to broadcast path-discovery probes. The MeshCoreOne iOS app has the same workaround.
5. **Run trace**.

> **Note:** the Select repeaters and Enter path types both display the resolved path at the bottom of the dialog. Target is automatically populated based on the node where you clicked the trace button. Be sure the resolved path is correct before running the trace.

**From the Settings tab:** click **Trace** in the companion's quick-actions row. This launches a target picker first because the Settings tab doesn't have a pre-chosen target; pick the contact you want to trace and the dialog continues normally.

The result view shows hops, total round-trip in ms, the per-hop path with SNR per hop, and the final SNR at your local radio on the echo. If the trace fails, the error toast names the failure mode (`not_in_mesh`, `path_discovery_timeout`, `send_failed`, etc.) — most of these mean "the radio link can't reach that node right now," not "your panel is broken."

> **Note:** the trace dialog requires meshcore integration v2.6.0 or newer. On older versions the dialog reports a *"service not registered"* error.

### Adjusting message retention

The chat archive has two retention knobs that the panel UI doesn't expose — they live on Home Assistant's standard config-entry options dialog instead.

1. **Settings → Devices & Services**.
2. Click the **MeshCore Chat** integration card.
3. Click **Configure** gear icon.
4. Two fields:
    - **Max messages per conversation** — default `500`, range `50`–`5000`. Per-conversation cap; older messages are dropped FIFO once the limit is hit. Bump this if you have chatty channels and want longer scrollback.
    - **Message retention days** — default `90`, range `1`–`365`. Age threshold for the startup retention pass. Anything older than this gets pruned the next time Home Assistant restarts.
5. **Save**.

The per-conversation cap applies on the next message that lands. The day cutoff applies on the next HA restart.

---

## Operational warnings

These are the gotchas that bite users on first encounter. Read all three before changing anything in Settings.

### Radio settings require a companion reboot to take effect

Changes to **TX power**, **frequency**, **bandwidth**, **spreading factor**, **coding rate**, or **path hash mode** are written to the companion device's persistent config when you save them — but the running radio keeps using the previous values until the radio itself restarts.

Behaviour you'll see if you skip the reboot:
- The Settings tab shows the new value (it reflects the persisted config).
- Other nodes still hear the radio on the *old* parameters.
- Traces that should now be reachable on the new parameters fail.

To apply the change:

1. **Devices** tab (or **Settings** tab — works from either).
2. Click the gear icon on the **companion** device card.
3. **Reboot**.
4. Wait ~5 seconds for the radio to come back online; the connection status badge in the panel header flips to **Online** when it's ready.

This is a hardware/firmware constraint, not a panel limitation — it is reported the radio typically applies its config at boot.

### Renaming the companion changes its entity_ids in HA

The companion's **name** is the user-visible string you set in **Settings → Companion profile**. It's also what HA uses to derive the `entity_id` for every sensor and binary_sensor the upstream `meshcore` integration registers for the device.

When you rename the companion, **every meshcore entity tied to it gets a new `entity_id`.** Concretely:

```
sensor.meshcore_<oldname>_battery_percentage
                ↓
sensor.meshcore_<newname>_battery_percentage
```

Anything in your HA configuration that referenced the old `entity_id` will silently stop working. The list of things that can break:

- **Automations** — triggers, conditions, actions referencing the old IDs.
- **Scripts** — same.
- **Dashboards** — every card whose entity is the old ID renders empty after rename.
- **Template sensors** / **template binary_sensors** — `states('sensor.meshcore_oldname_*')` returns `unknown`.
- **REST and webhook integrations** — anything outside HA pulling state by entity_id.
- **Recorder filters** / **history graph customizations** — referenced IDs disappear from the recorder.

Home Assistant does **not** automatically update those references; you have to walk through them and edit by hand.

If you need to rename, the safest order is:

1. Search your HA config (UI editors and YAML) for the old name. The Configuration → Search dialog handles the UI side; `grep -ri "meshcore_oldname_" config/` handles the YAML.
2. Make a note of every reference.
3. Rename the companion via the panel.
4. Update each reference to the new ID.
5. Restart Home Assistant (or reload the affected scripts/automations) so the new IDs are picked up.

If your install is small and brand-new, a rename is no big deal. If you've built dashboards on top of the meshcore entities, plan the rename window.

### Regenerating or importing the companion identity also rewrites entity_ids

The Settings tab's gear menu has a **Key Management** option with two destructive operations:

- **Regenerate Identity** — creates a new public/private key pair on the companion. Requires typing `REGENERATE` to confirm, since it's irreversible.
- **Import Private Key** — adopts a hex private key you paste in. Requires a device reboot afterwards.

Both have the same Home-Assistant-side consequence as renaming: the companion's identity changes, so every meshcore entity is re-derived and its `entity_id` changes. Anything in your HA config that referenced the old IDs (automations, scripts, dashboards, template sensors, REST integrations) breaks until updated. Treat this as the same kind of planned event as a rename — see [Renaming the companion changes its entity_ids in HA](#renaming-the-companion-changes-its-entity_ids-in-ha) above for the recommended sequence.

---

## Tips & troubleshooting

### Refreshing the firmware version on a managed repeater card

The firmware version shown in a managed repeater's header (e.g. `Firmware: v1.14.1`) is captured by the upstream [meshcore-ha](https://github.com/meshcore-dev/meshcore-ha) integration once at config time and is **not periodically re-queried**. After flashing new firmware on a remote repeater, the displayed version stays stale until you ask the integration to re-query.

To refresh:

1. **Settings → Devices & Services**.
2. Click the **MeshCore** integration card (the upstream one — *not* MeshCore Chat).
3. Click **Configure**.
4. Click the repeater you flashed.
5. Click **Save** — you don't need to change anything; the save action triggers a `ver` query against the repeater and updates Home Assistant's device registry.

The chat panel will pick up the new value on next refresh of the Devices tab (within ~30 s, or immediately if you switch tabs).

This is a limitation of the upstream integration, not the chat panel — the panel only displays what HA already knows. A future change to `meshcore-ha` could add `ver` to the periodic poll cycle and make this automatic.

### A managed client shows offline or reports no battery/telemetry

A managed client's card stays **offline** (its Online sensor never leaves `unknown`) and shows no battery or telemetry, even though you can send and receive chat messages with that contact. Messaging and telemetry are different request types: companion ("Pocket") clients reply to chat messages by default, but only answer **telemetry** requests when telemetry is enabled *and* your companion node is permitted to request it. Repeaters answer by default; plain clients don't — so a brand-new managed client commonly looks "offline" until you turn this on.

The fix is on the client device itself, in its MeshCore app:

1. Enable **telemetry**, so the device has something to report.
2. Allow your companion node to **request telemetry** — the device's permission/ACL for who may poll it.

Once both are set, the next poll succeeds: the Online sensor flips to **on**, and battery and telemetry sensors appear on the card. To retry immediately instead of waiting for the next poll cycle, reload the upstream integration at **Settings → Devices & Services → MeshCore → ⋮ → Reload**.

This is a property of the remote device, not a stale entity or stale config in Home Assistant — removing and re-adding the client doesn't change it.

### Showing a sensor you previously hid

Right-click a sensor on a device card (on a phone, press and hold it) and choose **Hide Sensor**. The card stops showing that sensor. To bring it back:

1. **Devices** tab (or **Settings** tab for the companion).
2. Click the gear icon of that device.
3. **View Hidden Sensors**.
4. The window lists everything you've hidden on that device. Click **Unhide** next to one, or **Unhide All** to bring them all back.

A repeater's **Message activity** graph can be hidden the same way: right-click it (or press and hold it on a phone) and choose **Hide Graph**, or pick **Hide Message Activity Graph** in the gear menu. It shows up in the same hidden list as **Message activity graph**, and **Unhide** or **Unhide All** brings it back. Hiding the graph only changes what you see. Home Assistant keeps recording the numbers behind it.

Hidden sensors and the hidden graph are remembered per device, in this browser only. They don't change anything in the upstream `meshcore` integration.

---

## Known limitations

- **Radio settings only take effect after a companion reboot.** Frequency, bandwidth, spreading factor, coding rate, TX power — change in Settings → Configure, save, then reboot the companion. The change is queued; the radio re-initialises on next boot.
- **Renaming the companion changes its entity_ids.** See [Renaming the companion changes its entity_ids in HA](#renaming-the-companion-changes-its-entity_ids-in-ha) above. Plan automation references accordingly.
- **No backend Python tests yet.** The integration is field-tested but not unit-tested. Issues are caught in production rather than CI. Track via the [GitHub issue tracker](https://github.com/mwolter805/meshcore-ha-chat/issues).
- **No reauthentication or device discovery.** The companion has no auth and no automatic discovery — meshcore (the upstream integration) handles all device pairing.

---

## See also

- [meshcore-dev/meshcore-ha](https://github.com/meshcore-dev/meshcore-ha) — the upstream integration that drives the radio. **Required.** All radio operations (sending messages, querying device info, configuring radio parameters, managing repeaters) ultimately go through it; this companion only renders and persists.
- [meshcore.io](https://meshcore.io) — project home page.
- [docs.meshcore.io](https://docs.meshcore.io) — protocol and firmware documentation.
- [README.md](./README.md) — installation, screenshots, requirements.
