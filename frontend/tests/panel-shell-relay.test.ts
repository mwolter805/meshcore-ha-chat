// @vitest-environment happy-dom

import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/meshcore-chat-panel';

// The panel shell listens for three Chat events: the channel list changed,
// a channel was removed, and the unread counts changed. Home Assistant lets
// only administrators subscribe to those with its own command, so the shell
// uses Chat's relay and falls back to Home Assistant's feed only when the
// relay is missing. A refused subscription must not become an unhandled
// rejection.

const EVENTS = ['meshcore_channels_updated', 'meshcore_channel_removed', 'meshcore_unread_updated'];

type Panel = HTMLElement & {
  hass?: unknown;
  updateComplete: Promise<unknown>;
  _setupSubscriptions: () => void;
};

// The browser-style tsconfig has no Node types; the test runs on Node.
const proc = (globalThis as unknown as {
  process: { on(e: string, f: (r: unknown) => void): void; off(e: string, f: (r: unknown) => void): void };
}).process;

interface Mocks {
  relayCalls: Array<{ cb: (e: unknown) => void; msg: Record<string, unknown> }>;
  eventCalls: Array<{ cb: (e: unknown) => void; type: string }>;
  eventUnsubs: Array<ReturnType<typeof vi.fn>>;
  unsubscribeRelay: ReturnType<typeof vi.fn>;
  hass: Record<string, unknown>;
}

function makeHass(opts: { relay: 'ok' | 'missing' | 'refused'; events: 'ok' | 'refused' }): Mocks {
  const relayCalls: Mocks['relayCalls'] = [];
  const eventCalls: Mocks['eventCalls'] = [];
  const unsubscribeRelay = vi.fn();
  const eventUnsubs: Array<ReturnType<typeof vi.fn>> = [];
  const hass = {
    states: {},
    callWS: vi.fn(async () => ({})),
    callService: vi.fn(async () => ({})),
    connection: {
      subscribeMessage: async (cb: (e: unknown) => void, msg: Record<string, unknown>) => {
        if (opts.relay !== 'ok') {
          throw { code: opts.relay === 'missing' ? 'unknown_command' : 'unauthorized' };
        }
        relayCalls.push({ cb, msg });
        return unsubscribeRelay;
      },
      subscribeEvents: async (cb: (e: unknown) => void, type: string) => {
        if (opts.events === 'refused') throw { code: 'unauthorized' };
        eventCalls.push({ cb, type });
        const unsubscribe = vi.fn();
        eventUnsubs.push(unsubscribe);
        return unsubscribe;
      },
    },
  };
  return { relayCalls, eventCalls, eventUnsubs, unsubscribeRelay, hass };
}

async function mountPanel(hass: unknown): Promise<Panel> {
  const panel = document.createElement('meshcore-chat-panel') as unknown as Panel;
  panel.hass = hass;
  document.body.appendChild(panel);
  await panel.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  return panel;
}

let rejections: unknown[] = [];
const onRejection = (e: unknown) => rejections.push(e);

afterEach(() => {
  document.body.innerHTML = '';
  rejections = [];
  proc.off('unhandledRejection', onRejection);
});

describe('panel shell event subscriptions', () => {
  it('gets the three events through the relay, for a user who is not an administrator', async () => {
    const m = makeHass({ relay: 'ok', events: 'refused' });
    await mountPanel(m.hass);
    // The three events in one subscription; the spam-rule event in its own,
    // so an older backend that does not know it cannot refuse the three.
    expect(m.relayCalls).toHaveLength(2);
    expect(m.relayCalls[0].msg.type).toBe('meshcore_chat/subscribe_events');
    expect([...(m.relayCalls[0].msg.events as string[])].sort()).toEqual([...EVENTS].sort());
    expect(m.relayCalls[1].msg.events).toEqual(['meshcore_chat_spam_rules_updated']);
    // Home Assistant's own feed is not used for them (it would be refused).
    expect(m.eventCalls.map((c) => c.type)).not.toEqual(expect.arrayContaining(EVENTS));
  });

  it('reloads the unread counts when a relayed unread event arrives', async () => {
    const m = makeHass({ relay: 'ok', events: 'refused' });
    const panel = await mountPanel(m.hass);
    const loadUnread = vi.fn();
    (panel as unknown as { _loadUnreadCounts: () => void })._loadUnreadCounts = loadUnread;
    m.relayCalls[0].cb({ event_type: 'meshcore_unread_updated', data: { entity_id: 'binary_sensor.x_messages' } });
    expect(loadUnread).toHaveBeenCalledTimes(1);
  });

  it('does not reload the counts for the open conversation\'s own unread event, but does for another', async () => {
    // So with "Latest activity" the open conversation keeps its place in the
    // list until the next refresh (see conversation-list-sort.test.ts).
    const m = makeHass({ relay: 'ok', events: 'refused' });
    const panel = await mountPanel(m.hass);
    const loadUnread = vi.fn();
    (panel as unknown as { _loadUnreadCounts: () => void })._loadUnreadCounts = loadUnread;
    (panel as unknown as { _activeChatEntityId: string | null })._activeChatEntityId = 'binary_sensor.open_messages';
    m.relayCalls[0].cb({ event_type: 'meshcore_unread_updated', data: { entity_id: 'binary_sensor.open_messages' } });
    expect(loadUnread).not.toHaveBeenCalled();
    m.relayCalls[0].cb({ event_type: 'meshcore_unread_updated', data: { entity_id: 'binary_sensor.other_messages' } });
    expect(loadUnread).toHaveBeenCalledTimes(1);
  });

  it('reloads the device data when a relayed channel event names the selected entry', async () => {
    const m = makeHass({ relay: 'ok', events: 'refused' });
    const panel = await mountPanel(m.hass);
    const loadDevice = vi.fn();
    (panel as unknown as { _loadDeviceData: () => void })._loadDeviceData = loadDevice;
    (panel as unknown as { _selectedEntryId: string })._selectedEntryId = 'entry-a';
    m.relayCalls[0].cb({ event_type: 'meshcore_channels_updated', data: { entry_id: 'entry-b' } });
    expect(loadDevice).not.toHaveBeenCalled();
    m.relayCalls[0].cb({ event_type: 'meshcore_channel_removed', data: { entry_id: 'entry-a' } });
    expect(loadDevice).toHaveBeenCalledTimes(1);
  });

  it('catches a refused subscription instead of leaving an unhandled rejection', async () => {
    proc.on('unhandledRejection', onRejection);
    const m = makeHass({ relay: 'refused', events: 'refused' });
    await mountPanel(m.hass);
    await new Promise((r) => setTimeout(r, 20));
    expect(rejections).toEqual([]);
  });

  it('falls back to Home Assistant events for an administrator when the relay is missing', async () => {
    const m = makeHass({ relay: 'missing', events: 'ok' });
    const panel = await mountPanel(m.hass);
    const types = m.eventCalls.map((c) => c.type);
    for (const t of EVENTS) expect(types).toContain(t);

    // An event that arrives on the fallback reaches the panel's handler.
    const loadUnread = vi.fn();
    (panel as unknown as { _loadUnreadCounts: () => void })._loadUnreadCounts = loadUnread;
    const unread = m.eventCalls.find((c) => c.type === 'meshcore_unread_updated');
    unread?.cb({ event_type: 'meshcore_unread_updated', data: { entity_id: 'binary_sensor.x_messages' } });
    expect(loadUnread).toHaveBeenCalledTimes(1);

    // Removing the panel releases every handle the fallback was given.
    const fallbackUnsubs = m.eventUnsubs.slice(0, EVENTS.length);
    expect(fallbackUnsubs).toHaveLength(EVENTS.length);
    // Nothing is released while the panel is still on the page.
    for (const unsubscribe of fallbackUnsubs) expect(unsubscribe).not.toHaveBeenCalled();
    panel.remove();
    for (const unsubscribe of fallbackUnsubs) expect(unsubscribe).toHaveBeenCalledTimes(1);
  });

  it('releases the relay subscription when the panel is removed', async () => {
    const m = makeHass({ relay: 'ok', events: 'refused' });
    const panel = await mountPanel(m.hass);
    panel.remove();
    expect(m.unsubscribeRelay).toHaveBeenCalled();
  });

  it('makes no subscription when set up on a panel that is not on the page', () => {
    const m = makeHass({ relay: 'ok', events: 'ok' });
    const panel = document.createElement('meshcore-chat-panel') as unknown as Panel;
    panel.hass = m.hass;
    panel._setupSubscriptions();
    expect(m.relayCalls).toHaveLength(0);
    expect(m.eventCalls).toHaveLength(0);
  });
});
