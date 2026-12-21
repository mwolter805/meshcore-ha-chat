# Changelog

All notable changes to **MeshCore Chat for Home Assistant** are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/) loosely; entries are most-recent-first.

## [0.6.0] - 2026-12-21

### Tested with

- **meshcore-ha v3.0.7** on a live installation. Its files there are the same as the v3.0.7 release. Older and newer meshcore-ha versions were not checked for this release.
- **Home Assistant** 2026.12.2 for the try-outs up to 18 December, 2026.12.3 for the channel removal try-out, and 2026.10.4 in tests.
- **meshcore_py** 2.3.22.
- **MeshCore firmware** 1.19.0 on the companion radio.
- On a real radio, and on an iPhone in the Home Assistant app:
  - **Phone notifications:** the bell, **All messages**, **Mentions only** and **Off**; a notification arriving and tapping it opening the conversation; no notification while the conversation is open on screen; showing only the sender's name; the phone list and the Settings checkbox.
  - **Filter direct messages by node type** and the **message length counter,** in a browser and on the phone.
  - **Chat icons coloured by node type,** looked at on the live installation.
  - **The iPhone layout** and the one-line message box that grows as you type.
  - **Removing a channel:** a new channel added to the same slot started with no messages.

Not confirmed on a real radio or phone. These were checked with tests only:

- notifications for a second Home Assistant user, and for a second radio
- the Nodes page's **Message** button opening the chat on a phone
- Enter starting a new line on a phone, and still sending on a laptop with a touch screen

### Requirements

These are the same as meshcore-ha v3.0.7 itself requires, plus one package of Chat's own.

- Home Assistant 2025.6.0 or newer.
- meshcore-ha: checked with v3.0.7. Newer and older versions were not checked for this release.
- Chat uses two Python packages that meshcore-ha installs: `meshcore` (the meshcore_py library) 2.3.11 or newer but older than 2.3.23, which is the range meshcore-ha v3.0.7 asks for, and `pynacl` 1.5.0 or newer. Chat also needs `regex` 2024.11.6 or newer, which Home Assistant installs if it is missing.
- Phone notifications need the Home Assistant app on the phone, signed in as the person who turns the bell on.

### Added

- **Phone notifications for a conversation (#34).** Each conversation now has a bell at the top. Tap it and choose **All messages**, **Mentions only** or **Off** (the starting choice). Mentions only means messages that name your radio, like `@[My Radio]` or `@MyRadio`. The first time, you also pick which of your phones to notify; it must have the Home Assistant app, signed in as you. Notifications work when the panel is closed, and tapping one opens that conversation. You get none for a conversation you have open on screen, for your own messages, for a message heard twice, or for messages your spam rules hide. A notification shows who sent the message and the start of it; in **Settings → Notifications** you can change the phone or show only "New message from" and the sender. Each person signed in to Home Assistant has their own bells.
- **Filter direct messages by node type (#91).** When you pick **DMs** in the chat list, a second row of buttons appears: Clients, Repeaters, Room Servers and Sensors, each with how many chats it has. Tap one to see only those chats, and tap it again to see them all. The **Manage** window has the same type buttons, now with counts and with room servers and sensors added. A button only shows when it has something to show. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change.
- **Message length counter (#92).** The message box now shows how much of a message's room you have used, such as `42/158`. It turns orange when you are close to the limit and red when you are over it. Direct messages can hold 158 bytes. Channel messages can hold 160 bytes minus your radio's name and `": "`, because MeshCore puts those in front of every channel message. Letters like `é` and emoji take more than one byte each. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change.

### Changed

- **On a phone, Enter starts a new line (#95).** Phone keyboards have no Shift+Enter, so there was no way to type a second line. Now the Enter key on a phone or tablet starts a new line, and you send with the send button (or Ctrl+Enter, or Cmd+Enter on Apple keyboards). On a computer, Enter still sends and Shift+Enter still starts a new line, also on laptops with a touch screen. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change.
- **The message box starts one line tall and grows as you type.** An empty message box used to be two lines tall. It now starts at one line, about the height of the send button, and gets taller line by line as you type, up to four lines; after that it scrolls. It goes back to one line after you send.
- **Type filter buttons show the full node colour.** The coloured line on the type buttons in the chat list, the **Manage** window and the Nodes page now uses the same colour as the node icons, instead of a faded copy that looked darker.
- **Chat icons are coloured by node type (#87).** In the chat list and in the **Manage** window, each contact's round icon now shows what kind of node it is: green for clients, orange for repeaters, purple for room servers and grey for sensors. These are the colours the Nodes page already uses. Channels now use the panel's main colour instead of orange, so they no longer look like repeaters. The filter buttons in the chat list and the **Manage** window have a lighter look to match, and the icon in a node's details window uses slightly darker shades of the same colours. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change.

### Fixed

- **Removing a channel now deletes its messages (#34).** Chat keeps a channel's messages under its slot number on the radio. Removing a channel used to leave them there, so a new channel added to the same slot showed the old channel's messages. Now removing a channel also deletes its stored messages, its read position and any notification bells set on it. Other channels and direct messages are not touched.
- **On a phone, a node's Message button opens the chat.** On the Nodes page, Message switched to the Chat tab but left you on the list of chats, so you had to find and tap the chat yourself. It now opens that chat, the same way tapping a notification does.
- **The panel fits the iPhone screen (#93, #95).** In the Home Assistant app on an iPhone, the panel was taller than the screen, so you had to scroll to reach the message box. It now fits. Lists run all the way to the bottom edge, and the message box stays just above the bar you swipe to go home. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change.
- **No more blank space under the Devices page or the spam filter card (#95).** On a phone you could scroll the Devices page past its end into empty space, and the spam filter card in Settings had a large empty area under it. Both now end where their content ends. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change.

### Maintenance

- Build tools updated for security advisories: Vite 8.1.7, and `semver` 6.3.2 under Babel. Babel and Rollup also got minor updates. The panel you install is not changed by these.
- The GitHub code scanning (CodeQL) steps now use version 4.39.7, which fixes a security advisory in the scanning tool itself.

## [0.5.0] - 2026-12-11

### Tested with

- **meshcore-ha v3.0.6** on a live installation, with the same one unreleased change as 0.4.0: removing a repeater's neighbor sensors also clears their long-term statistics. Chat has a command to remove stale neighbors that goes through that code, but the panel does not offer it and it was not used in this test. **Remove from discovered list** uses meshcore-ha's own `remove_discovered_contact` action, which was unchanged v3.0.6 there. Older meshcore-ha versions were not checked for this release.
- **Home Assistant** 2026.12.1, then 2026.12.2 after an update during testing, on a live installation, and 2026.10.4 in tests.
- **meshcore_py** 2.3.23, then 2.3.24 after the same update.
- **MeshCore firmware** on the companion radio: 1.16.0 for the spam filter and message time and hop count try-outs, then 1.19.0 after an update during testing. The tracked repeater was also updated from 1.16.0 to 1.19.0 during testing.
- On a real radio:
  - **Spam filter:** a text rule and **Hide this sender** hiding messages; the eye button showing them dimmed; hidden messages not raising unread counts, not moving the chat up and not found by search; switching a rule off or deleting it bringing the messages back; and the read-only view for a user who is not an administrator. Rules surviving a restart and a deliberately slow rule being paused were also checked there.
  - **Message time and hop count,** on a phone and a desktop: the default look, **Clock time**, hop counts on received channel messages, no count on direct messages or in their details window, and both settings staying after a reload.
  - **Remove from discovered list:** the confirm text, **Cancel**, removing one node, no button on Added contacts, and the view for a user who is not an administrator.
  - **The shorter Devices tab,** on a phone and a desktop: opening and closing rows, open rows remembered after a reload, hiding and unhiding the activity graph, the keyboard, the phone layout and the spacing on all four tabs.
  - **Firmware 1.19.0 commands** on the companion: `run_cli_command` with `get radio` and `gps`, and the two choices `set_advert_loc_policy` now offers.

Not confirmed on a real radio. These were checked with tests, and the commands also against the MeshCore firmware source:

- the repeater and room server commands added for firmware 1.17.0 to 1.19.0, including `room.post` and the GPS group
- the `tempradio` and `region put` fixes
- `set_autoadd_config` and `change_contact_flags` sending 0 with nothing ticked
- the orange **Update** label on a closed Devices row
- spam rules on a second radio
- a direct message with a hop count above 0, and a channel message at 0 hops

### Requirements

These are the same as meshcore-ha v3.0.6 itself requires, plus one package of Chat's own.

- Home Assistant 2025.6.0 or newer.
- meshcore-ha: checked with v3.0.6. Newer and older versions were not checked for this release.
- Chat uses two Python packages that meshcore-ha installs: `meshcore` (the meshcore_py library) 2.3.11 or newer, and `pynacl` 1.5.0 or newer. **New:** Chat now also needs `regex` 2024.11.6 or newer, which Home Assistant installs if it is missing.
- `run_cli_command` needs MeshCore firmware 1.18.0 or newer on the companion, and its `gps` commands need 1.19.0. Most of the new repeater and room server commands say which firmware version they need.

### Added

- **Spam filter.** You can now hide unwanted messages. Tap a message and choose **Hide this sender**, or add a rule on **Settings → Spam filter** that hides messages whose text or sender name matches a pattern. Hidden messages are not deleted and nothing is blocked on the radio: switch a rule off or delete it and the messages come back. Each radio has its own rules, and only administrators can change them. In a chat, the eye button beside search shows hidden messages, dimmed; a dot on it means the chat has some. Your own messages are never hidden. Hidden messages do not count as unread, do not move a chat up the list, and stay out of search unless the eye button is on. Thanks to DarkButterfly85, whose pull request #68 proposed spam rules.
- **Choose how message times look, and show hop counts.** Open **Settings** and find the **Chat** card. **Message time** can be **Time since** (the default, such as "2h") or **Clock time**. Clock time shows the hour and minute for today's messages, and the date too for older ones. It uses 12 or 24 hours, like your browser's language. Turn on **Show hop count** to see how many repeaters a received message passed through, such as "2 hops". It shows the fewest hops of all the copies your radio heard. Messages without a hop count show none. A direct message shows its count only when it is above 0, because the radio cannot tell how a direct message with 0 got to you. For the same reason, the window that opens when you tap a direct message no longer says "0 hops"; it still shows the signal strength. Nothing changes until you pick something, and each browser and the phone app keeps its own choice (#72).
- **Remove one discovered node.** Your radio hears far-away nodes, and they fill the Discovered list. Open the **Nodes** tab, click a discovered node, and click **Remove from discovered list** at the bottom of the window, then **Yes, remove**. The node leaves the list of the radio you have selected. It comes back if your radio hears it again, and your radio's own contact list is not changed. Only administrators see the button, and it is not shown for Added contacts. It uses meshcore-ha's own `remove_discovered_contact` action (#30).
- **A shorter Devices tab.** Each repeater and client is now one short row with its name, type and status. Click a row to open its full card; click it again to close it. Firmware version, key and location now sit inside the opened card. You can open any number of cards, and your browser remembers which ones are open after a reload. If your radio manages only one device, its card starts open. A small orange **Update** label on a closed row means new repeater firmware is ready; the full notice is in the opened card. On a wide screen the gear sits on the row; on a phone it is inside the opened card. On a phone the row leaves out the word Repeater or Client (the icon shows which), and the uptime is shown inside the opened card, so the name has room. Neighbors now load when you open a repeater's card.
- **Hide a repeater's message activity graph.** Right-click the graph (or press and hold it on a phone) and choose **Hide Graph**, or pick **Hide Message Activity Graph** in the gear menu. The graph is listed under **View Hidden Sensors**, where **Unhide** or **Unhide All** brings it back. This browser remembers the choice. Home Assistant keeps recording the numbers; only the picture is hidden. On Safari 12 a long press does nothing, so use the gear menu there.
- **Commands from MeshCore firmware 1.17.0 to 1.19.0 in Issue Command.** On the Devices tab, Issue Command now offers the newer repeater and room server commands: channel activity detection (`get cad`, `set cad`), front-end gain on the boards that have it (`radio.fem.rxgain`, `radio.fem.txgain`), `power`, which location adverts carry (`get advert.loc`, `set advert.loc`), a read-only login password (`get ro.password`, `set ro.password`), and posting to a room as the room server (`room.post`). A new **GPS** group has the GPS commands: status, on and off, clock sync, save location, current fix, one fix now, period, first-fix time limit, fix statistics and diagnostics. Most new commands say which firmware version they need. Some older descriptions now give the newer firmware's limits, such as which passwords must differ and which radios support boosted receive gain. On the Settings tab, the new **run_cli_command** sends a text command, such as `get radio`, to your companion (firmware 1.18.0 or newer). A name, radio or transmit power change made that way shows in Home Assistant only after the next device refresh. **change_contact_flags** now shows a checklist of named flags instead of a number, including **Allow remote CLI** (firmware 1.18.0 or newer); the flags you tick replace all of the contact's flags.
- **New requirement: the `regex` Python package** (2024.11.6 or newer). Recent Home Assistant versions already include it; otherwise Home Assistant installs it when Chat starts. It checks spam rules with a time limit, so a slow pattern cannot freeze Home Assistant.

### Removed

- **The unused `meshcore_chat/get_blocked_contacts` and `meshcore_chat/set_contact_blocked` commands.** The panel never used them, and they only kept a list in memory that nothing read. Use the spam filter to hide a sender instead.
- **Four Settings-tab commands that always failed.** `poweroff`, `set_radio.rxgain` and `set_flood_max` asked for functions the meshcore library does not have, and meshcore-ha refuses `import_private_key`. On firmware 1.18.0 or newer, use **run_cli_command** with `poweroff` or `set radio.rxgain on` instead. Importing an identity stays in **Settings → Key Management**.

### Fixed

- **Buttons that only administrators can use are now hidden from other users.** On the Nodes tab, **Add Contact**, **Remove Contact** and **Clear Stale** were shown to everyone, but Home Assistant refused them for users who are not administrators. Those users no longer see them.
- **Clearing all discovered nodes no longer touches Added contacts.** An Added contact can also stay in the discovered list. The `meshcore_chat/clear_discovered_contacts` command, when asked to clear everything, removed that record and the Added contact's status sensor with it. It now leaves Added contacts alone. The panel does not offer this "clear everything" choice. Clear Stale uses meshcore-ha's own cleanup and is unchanged.
- **Two pop-up windows could sit out of place on older browsers.** The dark backdrop behind the windows on the Settings and Devices tabs used a newer style rule that older browsers (before Chrome 87 or Safari 14.1, such as an old Android phone) ignore. There the backdrop might not cover the screen. It now uses a rule every supported browser understands.
- **The Nodes tab stayed empty on old iPhones and Macs.** Safari before version 14 (such as iOS 12 or 13) lacks a check the Chat and Nodes tabs used to notice the window changing size. There the Nodes tab stopped before loading its list. Both tabs now use a check those browsers understand.
- **Spacing was missing on older browsers.** Rows of buttons, labels and icons across the panel used a newer style rule for the space between items. Browsers before Chrome 84 or Safari 14.1 (such as an iPhone on iOS 13) ignore it, so items there touched each other. The panel now spaces them with a rule every supported browser understands. Newer browsers look the same as before.
- **The `tempradio` command on the Devices tab always failed.** The dialog separated its five values with spaces, but the firmware expects commas, so it answered "Error, invalid params". It now takes one value, such as `906.875,250,11,5,30` (frequency, bandwidth, spreading factor, coding rate, minutes).
- **Device commands with two values could send them in the wrong order.** Issue Command on the Devices tab sent the values in the order you filled them in. For `region put`, filling in the parent first created a region with the parent's name. It now always sends them in the command's own order.
- **A Settings-tab checklist with no box ticked failed.** `set_autoadd_config` showed "Value: 0" but sent no value, so the command failed. A checklist with nothing ticked now sends 0.
- **`set_advert_loc_policy` offered a choice a companion does not have.** It listed **Saved Prefs (2)**, but a companion has only two choices: no position, or share its position. It treated 2 the same as share. The list now offers **None** and **Share position**. A radio already set to 2 shows as **Share position (2)**.
- **Download diagnostics failed for MeshCore Chat.** Settings → Devices & services → MeshCore Chat → ⋮ → **Download diagnostics** gave an error instead of a file. It works again. The file now shows how many chats have a read marker, instead of unread counts.

## [0.4.0] - 2026-12-10

### Tested with

- **meshcore-ha v3.0.6** on a live installation, with one unreleased change: removing a repeater's neighbor sensors also clears their long-term statistics. Chat has a command to remove stale neighbors that goes through that code, but the panel does not offer it and it was not used in this test. Older meshcore-ha versions were not checked for this release.
- **Home Assistant** 2026.12.1 on a live installation, and 2026.10.4 in tests.
- **meshcore_py** 2.3.23.
- On a real radio: the new chat order moving a conversation at the next unread refresh, the Settings "Chat" card switching between "Latest activity" and "Fixed order" without a reload, and the unread badges.

### Requirements

These are the same as meshcore-ha v3.0.6 itself requires.

- Home Assistant 2025.6.0 or newer.
- meshcore-ha: checked with v3.0.6. Newer and older versions were not checked for this release.
- MeshCore Chat installs no Python packages of its own. It uses two that meshcore-ha installs: `meshcore` (the meshcore_py library) 2.3.11 or newer, and `pynacl` 1.5.0 or newer.

### Changed

- **Chats are now listed by latest activity.** The chat list puts the channels and the direct messages with the newest messages first. Channels stay above direct messages. This is the new default for everyone. To keep the old order, open **Settings**, find the **Chat** card at the bottom and set **Chat order** to **Fixed order**. Each browser and the phone app keep their own setting, so change it on each one you use. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change (#70).

### Added

- **A notice when newer firmware is available.** If meshcore-ha reports that your radio or a tracked repeater can be updated, Chat now shows an orange notice on that device. It shows the new version, the version you have, and a link to the release notes. For your radio it is on the Settings tab. For a repeater it is on the Devices tab. The Settings and Devices tab names also get a small orange dot while a notice is showing. The notice goes away when the update is installed or skipped. Chat only tells you about updates; it never installs them. This needs meshcore-ha v3.0.5 or newer. With older versions you see nothing new. This was checked on a real radio and repeater with a real newer firmware release. That the notice goes away after an install or skip was checked with tests only.
- **Room posts show who wrote them (#69).** In a room server conversation, each post now shows its author's name instead of the room's name. If the author is not one of your contacts, it shows "Unknown" and the first characters of their key. This needs meshcore-ha v3.0.6 or newer. With older versions, rooms look as before. This was checked with simulated room posts only, not with a real room server. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this change.
- **Search shows who wrote a room post.** In a room server conversation, search results show the writer instead of the room's name, and searching for a writer's name finds their posts. Like the room names above, this was checked with simulated room posts only, not with a real room server.
- **A message that could not be sent now says why.** When meshcore-ha refuses a send because there has been too much recent traffic, the failed message shows "Not sent: too much recent traffic. Try again in about N seconds." A message that is too long says how many bytes it has and how many are allowed. Any other reason meshcore-ha gives is shown the same way. Your text still goes back into the box. Home Assistant's own pop-up for this is turned off, so you see one notice instead of two. The wording is English only.
- **A message that meshcore-ha could not send is now marked as not sent (meshcore-ha 3.0.0 and newer).** Before, meshcore-ha reported most failures (the radio refused the message, the contact was not found, the radio was not connected, an unexpected error) only in its log, and Chat showed the message as sent. Now the message is marked failed with a short reason, and your text goes back into the box. For an unexpected error the line reads "May not have been sent. Check before sending again." Every user sees it, not only administrators. Administrators can read the technical error text in the browser's developer console.
- **New messages and delivery updates now appear live for users who are not administrators.** Home Assistant lets only administrators receive these events directly, so other users waited for the panel's 30-second check. Chat now passes them on through a new command, `meshcore_chat/subscribe_events`. It carries only fields that every Chat user can already read in the conversation. Administrators use the same command, and if it is missing (for example after an update, before Home Assistant is restarted) they fall back to Home Assistant's own feed.

### Fixed

- **The battery tile showed "—%" for a node with no battery.** From meshcore-ha 3.0.6, a node on mains power reports an unknown battery level. The tile is now hidden for it, as the panel header already did. If the radio is disconnected, the tile stays and shows "—%".
- **A tracked device could show as offline between polls.** From meshcore-ha 3.0.6, the parent can poll a node less often when many nodes are tracked. Chat's own online check now uses the same poll interval as meshcore-ha. This only matters when the device's Online sensor is not available.
- **A renamed "Online" sensor stopped the Devices tab from showing a device's online state.** Chat now finds the sensor by its internal ID, so renaming the sensor or the tracked device no longer breaks the link.
- **A direct message did not show up live in a conversation that was already open.** After Home Assistant starts, meshcore-ha creates the message entity for a contact only when the first message to or from that contact arrives. If you opened the conversation before that, Chat had nothing to listen to and the received messages stayed hidden until you left the conversation and came back. Chat now notices when the entity appears and starts listening at once.
- **The channel list and the unread badges did not update live for users who are not administrators, and the panel logged errors.** Home Assistant lets only administrators listen to those events directly, so for everyone else the panel's request was refused and went unhandled. The panel now gets the three events (channel list changed, channel removed, unread counts changed) through Chat's own relay, falls back to Home Assistant's event feed for an administrator when the relay is missing, and ignores a refused request.
- **Buttons on the Nodes page ran off a narrow screen (#71).** They now wrap onto a second row. Thanks to [@Sodium-Hydrogen](https://github.com/Sodium-Hydrogen) for this fix.
- **A conversation shows "1 new" for a message you already read.** When a message arrived while you were reading at the bottom of a conversation, it was not marked as read. After you switched to another conversation, the first one showed an unread badge for that message. Messages that arrive while you are at the bottom are now marked as read.

Not tested on a real radio. These changes were checked against recorded or simulated data only:

- the reason line under a failed message
- the "not sent" notices
- the battery tile
- the device status changes
- the Devices tab finding a renamed "Online" sensor
- the fix for a direct-message conversation that did not update live until it was reopened

Known limits of the "not sent" notice: it carries no message text, so it is matched to your message by the contact or channel. If two people send to the same contact or channel at the same moment, one person's failure could mark the other person's message. A send to a radio that Chat does not know about gives no notice. After an update, until Home Assistant has been restarted, a failure that the radio integration reports without an error still shows as sent. For an unexpected error the notice says "May not have been sent", because the message may already have gone out.

### Maintenance

- Three tools used only to build and test the panel had security advisories and were updated. The panel file that ships is byte for byte the same as before.
- For developers: the `npm run lint` command is removed. It called a tool that was never installed, so it never worked. The build already runs TypeScript's strict checks.
- The automated checks on GitHub now also run the Python tests on every pull request.
- The panel is now built and tested on GitHub with Node 24 instead of Node 20, which is no longer supported. The panel file that ships is byte for byte the same.
- The Python tests now install every package at an exact version checked by its hash, so they always run against the same Home Assistant. The list people edit is `requirements_test.in`; `requirements_test.txt` is made from it. Dependabot proposes newer versions.
- GitHub's panel check now also fails when the committed panel file does not match a fresh build. Pull requests from forks get a warning instead.
- A test helper no longer uses a Python function that Python 3.16 removes.
- Dependabot no longer proposes Babel 8. The build's Babel plugin for rollup does not support Babel 8 yet.
- The tools that build and test the panel (rollup and its plugins, vitest 5) and the GitHub Actions the checks use are updated, from Dependabot's pull requests #59, #60, #62, #64 and #73. The panel file that ships is byte for byte the same.
- Build tools updated (Babel 7.29.17); the shipped panel is slightly smaller and behaves the same.
- The integration now lists a category, `"categories": ["messaging_notifications.chat_apps"]`, so Home Assistant and HACS can group it with other chat apps.

## [0.3.2] - 2026-11-13

This release makes MeshCore Chat work properly with meshcore-ha 3.x. It has fixes only, no new features.

### Tested with

- **meshcore-ha v3.0.5**, with the full test set. Also run against v3.0.4.
- **meshcore-ha v2.7.0 and v2.10.0**, with a smaller check only.
- **Home Assistant** 2025.6.0 and 2026.10.4 in tests, and 2026.11.1 on a live installation.
- **meshcore_py** 2.3.17.

### Requirements

These are the same as meshcore-ha v3.0.5 itself requires.

- Home Assistant 2025.6.0 or newer. This is a higher minimum than MeshCore Chat 0.3.1 had.
- meshcore-ha v2.7.0 or newer.
- MeshCore Chat installs no Python packages of its own. It uses two that meshcore-ha installs: `meshcore` (the meshcore_py library) 2.3.11 or newer, and `pynacl` 1.5.0 or newer.

### Fixed

- **Region list is empty on meshcore-ha 3.x (#50, #53).** The channel dialog now reads your regions from where meshcore-ha 3.x keeps them. Older meshcore-ha versions still work. Clearing the region list is respected. The same fix was offered in #54. Thanks to [@Poket-Jony](https://github.com/Poket-Jony).
- **Path Hash Mode always shows "1 byte".** Settings now reads the real value from the radio. If the radio does not answer, it shows "Unknown" and does not guess. Thanks to [@vharbich](https://github.com/vharbich) for [#49](https://github.com/mwolter805/meshcore-ha-chat/pull/49).
- **The panel breaks when the separate MeshCore card is also installed (#39).** Both used the same internal name for a page element. MeshCore Chat now uses its own name, so the two can be installed together.
- **Home Assistant warns about a deprecated device lookup (#45).** MeshCore Chat now uses the newer lookup, and looks devices up for the selected radio only.
- **Commands on meshcore-ha 3.x.** Commands now go through meshcore-ha's own command service. This keeps its permission checks, sends the command to the radio you selected, and shows its real error messages.
- **Identity import and regenerate on meshcore-ha 3.x.** An administrator can import or regenerate the radio's identity key again. MeshCore Chat waits for the radio to reconnect and checks that the new identity is the one that was requested. If the radio rejects the key, it is not rebooted.
- **Delivery status.** A delivered channel message keeps its status. "Collecting", "cannot be observed" and "no repeaters heard it" are now shown as three different states.
- **Failed sends.** If sending fails with an error, your text is kept so you can try again, and no other message is marked as failed by mistake.
- **Messages loading at the same time as status updates.** They no longer overwrite each other.
- **Direct messages from a sender with no name** now appear right away.
- **Too-long messages** are still refused, and your text is kept. They are never cut short or split without telling you.
- **Smaller fixes:** replies to remote commands go to the right radio, the node list refreshes after discovered contacts are cleared, and the CLI Console counter no longer appears among device readings.

### Maintenance

- The panel is now built with TypeScript 7 and a newer bundler. The panel file that ships is byte for byte the same as one built with the old tools.
- The automated checks on GitHub use newer versions of their tools.

### Known limitations

- If the radio is offline but the send call still returns normally, a message can stay "sending". meshcore-ha's failure event does not say which message failed, so MeshCore Chat cannot always tell.
- A message marked as failed in the panel, and its kept text, are remembered only until you reload the page.
- Identity import and regenerate, and saving every Path Hash Mode, were tested with a simulated radio. They were not tested on a real radio through a reboot.
- Not every combination of Home Assistant and meshcore-ha versions was tested. See "Tested with". meshcore-ha 2.x had only a smaller check; if you can, use meshcore-ha 3.0.5.

## [0.3.1] - 2026-06-24

### Fixed

- **Blank sidebar panel on older Android System WebViews (GitHub issue #22).** The panel bundle is now down-leveled at build time so it parses on browser engines back to roughly 2018 (Chrome / Android System WebView 64, Safari 12). The Lit 3 runtime ships ES2021 logical-assignment syntax (`??=`, `||=`, `&&=`) that an Android System WebView older than Chromium 85 cannot parse, which left the panel blank in the Home Assistant Android companion app while it rendered correctly in a desktop browser. The build now runs the assembled bundle through `@babel/preset-env` against an explicit `browserslist` floor; behavior on modern engines is unchanged and no new runtime polyfills are added.

## [0.3.0] - 2026-06-18

### Fixed

- **Device-config commands no longer report success on failure (GitHub issue #7).** Setting TX power, coordinates, radio parameters, or path-hash mode from the Settings tab now inspects each command's result: a firmware NACK or an error event surfaces a failure that names the setting that failed, the reason the device reported, and any settings already applied in that request, then stops — instead of silently reporting success while the radio was unchanged.
- **Storage hardening (GitHub issue #6).** A failed save of the message store, unread cursors, or channel scopes no longer risks silent message loss: save failures are caught and the affected conversations stay marked dirty for a passive retry, and message loads validate their on-disk shape and fall back to empty on corrupt data *without* overwriting the file. One aggregated error is logged per failed flush rather than a crash.
- **Channel add / edit / remove no longer fails after an upstream rename.** Saving a channel now calls the core integration's public `fetch_all_channel_info()`; the prior private method had been renamed upstream, which broke channel management with an `AttributeError`.
- **Editing a channel no longer regenerates a custom key.** The Edit Channel dialog now loads a channel's existing key, so changing a channel's region scope (or any other field) preserves a custom key instead of silently re-deriving it from the name — which had caused messages to stop decrypting across nodes.
- **Spurious error toast on contact add / remove.** Routed contact add/remove now treats a body-less OK from the core integration as success, so adding or removing a contact no longer shows an error even though the change took effect.

### Added

- **Per-channel region scope (GitHub issue #2).** Each channel can now be given a MeshCore region scope so sends are limited to that region, with an **All regions** option for an explicit global flood — matching the official app's "Set Scope". Received messages show the inbound scope (the region name, or an "all regions" badge for a global flood); the global label is derived by the panel itself from data the core integration already emits, so it works on a stock upstream install. Requires core meshcore-ha v2.7.0+ and companion firmware v1.10.0+ (see Compatibility).
- **Rich companion device card.** The Settings-tab companion card now renders the same hero tiles managed repeaters/clients get — battery (or USB/mains), signal (RSSI · SNR), radio activity, and message sent/received counts — plus a diagnostics sensor table (noise floor, TX queue), the radio fault flags (Packet Pool / CAD Timeout / RX-Start Timeout) shown as OK/Detected rows, and a 48-hour message-rate graph. The radio-activity tile is a lifetime average of the companion's cumulative TX/RX airtime over uptime (the companion exposes raw airtime rather than the windowed utilisation a repeater reports), and the Messages Received tile annotates the RX error rate from `recv_errors`. The tiles self-hide when their entities are absent, so the card is unchanged unless **Self Diagnostics** is enabled in the upstream meshcore integration.
- **Command dialog improvements.** The Issue Command dialog now shows human-readable values, a live device-response feed, and a distinct "login not confirmed" state; v1.16 firmware command-dialog updates are included.
- **Message-rate chart tooltip** and composer polish in the chat tab.

### Security

- **Disclosure policy and posture doc.** Added `SECURITY.md` (private vulnerability reporting via GitHub, coordinated-disclosure terms, and a Home Assistant trust-model scope note) and `docs/security-posture.md` documenting the threat model and trust boundaries — Lit auto-escaping at the render layer, the admin gate on every device- and config-changing WebSocket command, schema validation, and on-disk message persistence.
- **Automated security scanning.** Added CodeQL (Python + TypeScript), OpenSSF Scorecard, and Dependabot, with a Security section and status badges in the README. All workflow actions are pinned to commit SHAs.

### Compatibility

- **Home Assistant 2024.12+** — unchanged.
- **Core meshcore-ha integration floor raised to v2.7.0** (from v2.6.0). The region scope selector and "All regions" option rely on the message `scope` argument and inbound `region_scope` / `flood_scope` fields added to the core integration in v2.7.0 (released 2026-05-31); the rest of the release works on the prior floor.
- **Companion firmware v1.10.0 or newer** is required for the region scope feature — MeshCore flood-scope support landed in companion firmware v1.10.0.
- **No migration.** Channel keys, stored messages, unread cursors, and saved channel scopes are preserved across the upgrade.

## [0.2.1] - 2026-05-16

### Fixed

- **Custom channel keys (GitHub issue #1).** The "Custom Key" field in
  the Add Channel dialog now correctly accepts a 32-character hex
  string (16 bytes, AES-128) — matching the MeshCore protocol's
  channel-key size and the meshcore_py SDK's validation. Previously
  the field required 64 hex characters and the backend silently
  truncated the input to the first 16 bytes, which meant users
  pasting a normal MeshCore channel key were blocked at validation,
  and users who padded their key to 64 chars only had its first half
  programmed on the radio. Backward compatibility note: channels
  already configured under the prior UI continue to work as-is on
  the radio; re-entering the same key elsewhere now requires only
  the first 32 hex characters of whatever was originally typed.

- **Unread badge clearing on channel re-entry.** When clicking back into
  a busy channel with unread messages exceeding one viewport, the badge
  no longer disappears prematurely and the viewport now lands at the
  unread divider (not at the conversation tail). The fix landed in two
  layers across two commits: the first removed an active-entity-zero
  heuristic in the badge state, added `overflow-anchor: none` to the
  chat container, and gated mark-read during the post-switch scroll;
  the second simplified those gates by blocking the underlying race —
  lazy-load-older firing on the synthetic scroll event that follows
  Lit's re-render after `_fetchAroundAnchor`, before
  `_doScrollWithRetry` positions the divider. Now mark-read fires
  reliably when the user can see the latest message (small or
  fully-visible-unread conversations) and stays when the tail is
  below viewport (long-history channel re-entry).

- **Unread divider** no longer renders when only outgoing groups follow
  the anchor — fixes a divider-projection inconsistency surfaced during
  multi-entry switching tests.

### Refactored

- **UnreadController architecture.** The frontend's unread
  state is now consolidated in a single panel-owned `UnreadController`.
  It introduces the controller and migrates the badge data
  subscription, moves the per-conversation read-progress state
  machine into the controller (anchor, grace window, post-switch timer,
  dedup guard), and centralizes the "↓ N new" pill label and the
  `cursorAtTail` query.

### CI

- **Validate workflow** now skips on non-canonical repos via a
  `github.repository` guard, eliminating spurious HACS-validation
  failures on the private dev mirror.

### Compatibility

Same Home Assistant version floor as 0.2.0 (HA 2024.12+); same
core integration version floor (meshcore-ha v2.6.0+).

## [0.2.0] - 2026-05-09

First tagged release. Active development continues; treat this as an early preview, not a stable LTS.

### Security audit complete

A pre-public-release audit landed for this version:

- **Admin gate on 15 destructive WebSocket handlers.** Non-admin HA users can no longer wipe channel keys, regenerate the companion identity, reconfigure the radio, or issue commands to managed repeaters. See [INSTRUCTIONS.md → Permissions](./INSTRUCTIONS.md#permissions) for the full list.
- **XSS hardening.** Mention rendering escapes HTML instead of using `unsafeHTML`; regression test covers the previous attack vector.
- **Identity-dialog hardening.** Hex validation on key fields; IMPORT flow requires typed confirmation.

### What's in 0.2.0

- Sidebar chat panel with channels, DMs, contact list, and per-message route popups (hops, SNR, RSSI, exact receive timestamp).
- Persistent message store (default 90-day / 500-msg per conversation, configurable to 1–365 days / 50–5000 msgs).
- Cross-conversation date-range search.
- Unread-count cursor — survives reloads, gates auto-mark-read on user engagement, refreshes on entry switch.
- Devices tab — per-device sensor tiles (SNR, RSSI, airtime, battery), neighbor tables, quick-action buttons, Issue Command, Reboot, Start OTA Update.
- Nodes tab — full network discovery view, filterable by Added / Discovered and by node type, with last-heard sort and stale-record cleanup.
- Settings tab — radio configuration (TX power, frequency, bandwidth, spreading factor, coding rate, path-hash mode), rename, location, Key Management.
- Trace dialog with Discover, Select repeaters, and Enter path modes.

### Requirements

- Home Assistant **2024.12** or newer.
- Core [meshcore-ha](https://github.com/meshcore-dev/meshcore-ha) integration **v2.6.0** or newer (released 2026-04-27). 0.2.0 of the chat companion calls the structured query services (`meshcore.get_contacts`, `meshcore.trace`) introduced in 2.6.0.

### Installation

Via HACS — see the [README's Installation section](./README.md#installation). After install, restart HA and add the integration from **Settings → Devices & Services → Add Integration → MeshCore Chat**.

### Known issues

- The **Discover** trace mode (flood path discovery) sometimes silently drops on multi-hop routes. If a Discover trace fails, switch to **Select repeaters** or **Enter path** in the trace dialog to specify the route explicitly.

### Upgrading

First tagged release — no migration. If you've been tracking `main` via HACS, switch HACS to track tagged releases and pin v0.2.0.
