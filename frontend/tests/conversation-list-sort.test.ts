// @vitest-environment happy-dom

import { describe, expect, it, afterEach, vi } from 'vitest';
import { html, render } from 'lit';
import { UnreadController } from '../src/chat/unread-controller';
import '../src/components/conversation-list';
import { getUnreadAndLastRead } from '../src/api';
import type { Channel, Contact, HomeAssistant } from '../src/types';
import {
  ChatSettingsController,
  CHAT_SORT_ORDER,
} from '../src/components/chat-settings';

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

describe('ConversationList sorting by most recently messaged', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it.each([
    {
      label: 'most recently messaged channels and nodes at the top when sortOrder is RECENT',
      sortOrder: CHAT_SORT_ORDER.RECENT,
      expectedAll: [
        'Local',           // channel, 11:00
        'Public',          // channel, 10:00
        'Recent Node',     // node, 12:00
        'Unmessaged Node', // node, no messages (0)
      ],
      expectedChannels: ['Local', 'Public'],
      expectedDms: ['Recent Node', 'Unmessaged Node'],
    },
    {
      label: 'original insertion order when sortOrder is DEVICE',
      sortOrder: CHAT_SORT_ORDER.DEVICE,
      expectedAll: [
        'Public',          // channel, added 1st
        'Local',           // channel, added 2nd
        'Unmessaged Node', // node, added 3rd
        'Recent Node',     // node, added 4th
      ],
      expectedChannels: ['Public', 'Local'],
      expectedDms: ['Unmessaged Node', 'Recent Node'],
    },
  ])(
    'orders conversations by $label while preserving filter tabs',
    async ({ sortOrder, expectedAll, expectedChannels, expectedDms }) => {
      vi.spyOn(ChatSettingsController.prototype, 'value', 'get').mockReturnValue({
        sortOrder,
      });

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

      const container = document.createElement('div');
      document.body.appendChild(container);
      render(
        html`
          <meshcore-conversation-list
            .conversations=${conversations}
            .unread=${unread}
            .unreadCounts=${unread.counts}
            .nodePrefix=${'aabbcc'}
          ></meshcore-conversation-list>
        `,
        container,
      );

      const listEl = container.querySelector('meshcore-conversation-list') as HTMLElement & {
        updateComplete: Promise<unknown>;
      };
      await listEl.updateComplete;

      const renderedNames = () =>
        Array.from(listEl.shadowRoot!.querySelectorAll('.conversation-name')).map((el) =>
          el.textContent?.trim(),
        );

      // Default "All" tab
      expect(renderedNames()).toEqual(expectedAll);

      // Switch to "Channels" tab
      const buttons = Array.from(
        listEl.shadowRoot!.querySelectorAll<HTMLButtonElement>('.filter-btn'),
      );
      const channelsBtn = buttons.find((b) => b.textContent?.trim() === 'Channels');
      expect(channelsBtn).toBeDefined();
      channelsBtn!.click();
      await listEl.updateComplete;

      expect(renderedNames()).toEqual(expectedChannels);

      // Switch to "DMs" tab
      const dmsBtn = buttons.find((b) => b.textContent?.trim() === 'DMs');
      expect(dmsBtn).toBeDefined();
      dmsBtn!.click();
      await listEl.updateComplete;

      expect(renderedNames()).toEqual(expectedDms);
    },
  );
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

