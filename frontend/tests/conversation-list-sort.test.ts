// @vitest-environment happy-dom

import { describe, expect, it, afterEach, beforeEach, vi } from 'vitest';
import { html, render } from 'lit';
import { UnreadController } from '../src/chat/unread-controller';
import '../src/components/conversation-list';
import '../src/pages/settings-page';
import { getUnreadAndLastRead } from '../src/api';
import type { Channel, Contact, DeviceConfig, HomeAssistant } from '../src/types';
import { CHAT_ORDER, CHAT_ORDER_STORAGE_KEY, writeChatOrder, type ChatOrder } from '../src/components/chat-settings';

vi.mock('../src/api', async (original) => ({
  ...await original<typeof import('../src/api')>(),
  getDeviceConfig: vi.fn(),
  setDeviceConfig: vi.fn(),
}));

function makeChannel(idx: number, name: string): Channel {
  return {
    channel_idx: idx,
    name,
  } as Channel;
}

function makeContact(prefix: string, name: string): Contact {
  return {
    pubkey_prefix: prefix,
    adv_name: name,
    added_to_node: true,
  } as Contact;
}

/** A plain in-memory storage, so each test starts with nothing saved. */
function stubLocalStorage() {
  const store = new Map<string, string>();
  const storage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => { store.set(key, String(value)); },
    removeItem: (key: string) => { store.delete(key); },
    clear: () => { store.clear(); },
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    get length() { return store.size; },
  };
  vi.stubGlobal('localStorage', storage);
  Object.defineProperty(window, 'localStorage', { value: storage, configurable: true });
}

function saveOrder(order: ChatOrder) {
  window.localStorage.setItem(CHAT_ORDER_STORAGE_KEY, order);
}

type ListEl = HTMLElement & { updateComplete: Promise<unknown> };

/**
 * Render a conversation list the way chat-page does: `unreadCounts` is
 * re-bound from the controller on each render, which is what tells the
 * list that a refresh arrived.
 */
async function mountList(
  unread: UnreadController,
  conversations: Array<Contact | Channel>,
  nodePrefix: string,
) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const draw = () =>
    render(
      html`
        <meshcore-conversation-list
          .conversations=${conversations}
          .unread=${unread}
          .unreadCounts=${unread.counts}
          .nodePrefix=${nodePrefix}
        ></meshcore-conversation-list>
      `,
      container,
    );
  draw();
  const listEl = container.querySelector('meshcore-conversation-list') as ListEl;
  await listEl.updateComplete;
  const names = () =>
    Array.from(listEl.shadowRoot!.querySelectorAll('.conversation-name')).map((el) =>
      el.textContent?.trim(),
    );
  /** Feed a backend refresh and re-render, as the panel and chat-page do. */
  const refresh = async (lastMessageAt: Record<string, string>) => {
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: lastMessageAt }, null);
    draw();
    await listEl.updateComplete;
  };
  const clickTab = async (label: string) => {
    const btn = Array.from(listEl.shadowRoot!.querySelectorAll<HTMLButtonElement>('.filter-btn'))
      .find((b) => b.textContent?.trim() === label);
    expect(btn).toBeDefined();
    btn!.click();
    await listEl.updateComplete;
  };
  return { listEl, names, refresh, clickTab };
}

beforeEach(() => {
  stubLocalStorage();
});

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('ConversationList sorting by most recently messaged', () => {
  it.each([
    {
      label: 'most recently messaged channels and nodes at the top when the order is latest activity',
      order: CHAT_ORDER.RECENT,
      expectedAll: [
        'Local',           // channel, 11:00
        'Public',          // channel, 10:00
        'Recent Node',     // node, 12:00
        'Unmessaged Node', // node, no messages (0)
      ],
      expectedUnread: ['Recent Node'],
      expectedChannels: ['Local', 'Public'],
      expectedDms: ['Recent Node', 'Unmessaged Node'],
    },
    {
      label: 'original insertion order when the order is fixed',
      order: CHAT_ORDER.FIXED,
      expectedAll: [
        'Public',          // channel, added 1st
        'Local',           // channel, added 2nd
        'Unmessaged Node', // node, added 3rd
        'Recent Node',     // node, added 4th
      ],
      expectedUnread: ['Recent Node'],
      expectedChannels: ['Public', 'Local'],
      expectedDms: ['Unmessaged Node', 'Recent Node'],
    },
  ])(
    'orders conversations by $label while preserving filter tabs',
    async ({ order, expectedAll, expectedUnread, expectedChannels, expectedDms }) => {
      saveOrder(order);

      const unread = new UnreadController();
      unread.ingestBackendData(
        {
          unread: {
            'binary_sensor.meshcore_aabbcc_111111_messages': 1,
          },
          last_read: {},
          last_message_at: {
            'binary_sensor.meshcore_aabbcc_ch_0_messages': '2026-06-09T10:00:00Z',
            'binary_sensor.meshcore_aabbcc_111111_messages': '2026-06-09T12:00:00Z',
            'binary_sensor.meshcore_aabbcc_ch_1_messages': '2026-06-09T11:00:00Z',
          },
        },
        null,
      );

      const conversations: Array<Contact | Channel> = [
        makeChannel(0, 'Public'),
        makeChannel(1, 'Local'),
        makeContact('222222bbbbbb', 'Unmessaged Node'),
        makeContact('111111aaaaaa', 'Recent Node'),
      ];

      const m = await mountList(unread, conversations, 'aabbcc');

      // Default "All" tab
      expect(m.names()).toEqual(expectedAll);

      await m.clickTab('Unread');
      expect(m.names()).toEqual(expectedUnread);

      await m.clickTab('Channels');
      expect(m.names()).toEqual(expectedChannels);

      await m.clickTab('DMs');
      expect(m.names()).toEqual(expectedDms);

      await m.clickTab('All');
      expect(m.names()).toEqual(expectedAll);
    },
  );

  it('re-sorts when a newer message arrives after the list is shown', async () => {
    const unread = new UnreadController();
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {
      'binary_sensor.meshcore_aabbcc_111111_messages': '2026-06-09T12:00:00Z',
      'binary_sensor.meshcore_aabbcc_222222_messages': '2026-06-09T10:00:00Z',
    } }, null);
    const m = await mountList(unread, [makeContact('111111aaaaaa', 'One'), makeContact('222222bbbbbb', 'Two')], 'aabbcc');
    expect(m.names()).toEqual(['One', 'Two']);

    await m.refresh({
      'binary_sensor.meshcore_aabbcc_111111_messages': '2026-06-09T12:00:00Z',
      'binary_sensor.meshcore_aabbcc_222222_messages': '2026-06-09T13:00:00Z',
    });
    expect(m.names()).toEqual(['Two', 'One']);
  });

  it('switches order both ways when the setting changes, without a reload', async () => {
    const unread = new UnreadController();
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {
      'binary_sensor.meshcore_aabbcc_222222_messages': '2026-06-09T12:00:00Z',
    } }, null);
    const m = await mountList(unread, [makeContact('111111aaaaaa', 'One'), makeContact('222222bbbbbb', 'Two')], 'aabbcc');
    expect(m.names()).toEqual(['Two', 'One']);

    writeChatOrder(CHAT_ORDER.FIXED);
    await m.listEl.updateComplete;
    expect(m.names()).toEqual(['One', 'Two']);

    writeChatOrder(CHAT_ORDER.RECENT);
    await m.listEl.updateComplete;
    expect(m.names()).toEqual(['Two', 'One']);
  });

  it('follows a change made on the Settings page while the list is open', async () => {
    const unread = new UnreadController();
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {
      'binary_sensor.meshcore_aabbcc_222222_messages': '2026-06-09T12:00:00Z',
    } }, null);
    const m = await mountList(unread, [makeContact('111111aaaaaa', 'One'), makeContact('222222bbbbbb', 'Two')], 'aabbcc');
    expect(m.names()).toEqual(['Two', 'One']);

    const page = document.createElement('meshcore-settings-page') as unknown as HTMLElement & {
      updateComplete: Promise<unknown>; _deviceConfig: DeviceConfig | null; _loading: boolean;
    };
    page._deviceConfig = null;
    page._loading = true;
    document.body.appendChild(page);
    await page.updateComplete;
    const select = page.shadowRoot!.querySelector('#chat-order-select') as HTMLSelectElement;

    select.value = 'fixed';
    select.dispatchEvent(new Event('change'));
    await m.listEl.updateComplete;
    expect(m.names()).toEqual(['One', 'Two']);

    select.value = 'recent';
    select.dispatchEvent(new Event('change'));
    await m.listEl.updateComplete;
    expect(m.names()).toEqual(['Two', 'One']);
  });

  it('uses only the selected radio\'s time for a contact both radios know', async () => {
    const unread = new UnreadController();
    // Radio A was selected first: the shared contact 111111 was active at 12:00 there.
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {
      'binary_sensor.meshcore_aaaaaa_111111_messages': '2026-06-09T12:00:00Z',
    } }, null);
    // Switch to radio B: the server returns only radio B's conversations.
    const m = await mountList(unread, [makeContact('111111abcdef', 'Shared'), makeContact('222222abcdef', 'Other')], 'bbbbbb');
    await m.refresh({
      'binary_sensor.meshcore_bbbbbb_111111_messages': '2026-06-09T08:00:00Z',
      'binary_sensor.meshcore_bbbbbb_222222_messages': '2026-06-09T10:00:00Z',
    });
    expect(unread.lastActivity('111111abcdef', 'bbbbbb')).toBe(Date.parse('2026-06-09T08:00:00Z'));
    expect(m.names()).toEqual(['Other', 'Shared']);

    // Even if another radio's time were present, the radio prefix decides.
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {
      'binary_sensor.meshcore_aaaaaa_111111_messages': '2026-06-09T12:00:00Z',
      'binary_sensor.meshcore_bbbbbb_111111_messages': '2026-06-09T08:00:00Z',
    } }, null);
    expect(unread.lastActivity('111111abcdef', 'bbbbbb')).toBe(Date.parse('2026-06-09T08:00:00Z'));
  });

  it('drops the time of a conversation that is gone at the next refresh', () => {
    const unread = new UnreadController();
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {
      'binary_sensor.meshcore_aabbcc_111111_messages': '2026-06-09T12:00:00Z',
    } }, null);
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {} }, null);
    expect(unread.lastActivity('111111aaaaaa', 'aabbcc')).toBe(0);
  });

  it('keeps the radio\'s order for ties and for conversations with no messages', async () => {
    const unread = new UnreadController();
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: {
      'binary_sensor.meshcore_aabbcc_333333_messages': '2026-06-09T10:00:00Z',
      'binary_sensor.meshcore_aabbcc_444444_messages': '2026-06-09T10:00:00Z',
      'binary_sensor.meshcore_aabbcc_ch_1_messages': 'not a time',
    } }, null);
    const m = await mountList(unread, [
      makeChannel(0, 'Chan0'), makeChannel(1, 'Chan1'),
      makeContact('111111aaaaaa', 'NoMsgA'), makeContact('444444dddddd', 'TieD'),
      makeContact('222222bbbbbb', 'NoMsgB'), makeContact('333333cccccc', 'TieC'),
    ], 'aabbcc');
    expect(m.names()).toEqual(['Chan0', 'Chan1', 'TieD', 'TieC', 'NoMsgA', 'NoMsgB']);
  });

  it('leaves the open conversation in place until the next refresh, then moves it', async () => {
    // The panel does not refresh the counts on the open conversation's own
    // unread event (see panel-shell-relay.test.ts); the list only changes
    // when a refresh arrives, for example after another conversation's event.
    const unread = new UnreadController();
    const before = {
      'binary_sensor.meshcore_aabbcc_111111_messages': '2026-06-09T12:00:00Z',
      'binary_sensor.meshcore_aabbcc_222222_messages': '2026-06-09T10:00:00Z',
    };
    unread.ingestBackendData({ unread: {}, last_read: {}, last_message_at: before }, null);
    const m = await mountList(unread, [makeContact('111111aaaaaa', 'One'), makeContact('222222bbbbbb', 'Open')], 'aabbcc');
    expect(m.names()).toEqual(['One', 'Open']);

    // A message arrives in the open conversation: no refresh, so no move.
    await m.listEl.updateComplete;
    expect(m.names()).toEqual(['One', 'Open']);

    // The next refresh carries its newer time and it moves up.
    await m.refresh({ ...before, 'binary_sensor.meshcore_aabbcc_222222_messages': '2026-06-09T13:00:00Z' });
    expect(m.names()).toEqual(['Open', 'One']);
  });
});

it('passes last_message_at from getUnreadAndLastRead into UnreadController', async () => {
  const mockHass = {
    callWS: async () => ({
      unread: { 'binary_sensor.meshcore_aabbcc_111111_messages': 1 },
      last_read: { 'binary_sensor.meshcore_aabbcc_111111_messages': 'm1' },
      last_message_at: {
        'binary_sensor.meshcore_aabbcc_111111_messages': '2026-06-09T12:00:00Z',
      },
    }),
  } as unknown as HomeAssistant;

  const data = await getUnreadAndLastRead(mockHass, 'entry-1');
  const unread = new UnreadController();
  unread.ingestBackendData(data, null);

  expect(unread.lastActivity('111111aaaaaa', 'aabbcc')).toBe(
    Date.parse('2026-06-09T12:00:00Z'),
  );
});
