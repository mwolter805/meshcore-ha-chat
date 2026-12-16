// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import { html, render } from 'lit';
import { UnreadController } from '../src/chat/unread-controller';
import '../src/components/conversation-list';
import type { Channel, Contact } from '../src/types';

function makeChannel(idx: number, name: string): Channel {
  return {
    channel_idx: idx,
    name,
    unread_count: 0,
  } as unknown as Channel;
}

function makeContact(prefix: string, name: string, type = 1): Contact {
  return {
    public_key: prefix.padEnd(64, '0'),
    pubkey_prefix: prefix,
    adv_name: name,
    type,
    added_to_node: true,
    unread_count: 0,
  } as unknown as Contact;
}

type ListEl = HTMLElement & {
  conversations: Array<Contact | Channel>;
  unreadCounts: Record<string, number>;
  updateComplete: Promise<unknown>;
};

describe('ConversationList filter tabs and DM type filters', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  async function mountList(
    conversations: Array<Contact | Channel>,
    unreadMap: Record<string, number> = {},
  ): Promise<ListEl> {
    const unread = new UnreadController();
    unread.ingestBackendData(
      {
        unread: unreadMap,
        last_read: {},
        last_message_at: {},
      },
      null,
    );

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

    const listEl = container.querySelector('meshcore-conversation-list') as ListEl;
    await listEl.updateComplete;
    return listEl;
  }

  const getRenderedNames = (listEl: ListEl) =>
    Array.from(listEl.shadowRoot!.querySelectorAll('.conversation-name')).map((el) =>
      el.textContent?.trim(),
    );

  const clickMainTab = async (listEl: ListEl, label: string) => {
    const btn = Array.from(
      listEl.shadowRoot!.querySelectorAll<HTMLButtonElement>(
        '.filter-bar:not(.type-bar) .filter-btn',
      ),
    ).find((b) => b.textContent?.trim().startsWith(label));
    expect(btn).toBeDefined();
    btn!.click();
    await listEl.updateComplete;
  };

  describe('Primary filter tabs (All, Unread, DMs, Channels)', () => {
    it('filters conversations across All, Unread, DMs, and Channels tabs', async () => {
      const conversations = [
        makeChannel(0, 'Public'),
        makeChannel(1, 'Emergency'),
        makeContact('111111aaaaaa', 'Alice', 1),
        makeContact('222222bbbbbb', 'Summit Repeater', 2),
      ];

      const listEl = await mountList(conversations, {
        'binary_sensor.meshcore_aabbcc_ch_1_messages': 2,
        'binary_sensor.meshcore_aabbcc_111111_messages': 1,
      });

      // Default "All" tab shows channels and contacts
      expect(getRenderedNames(listEl)).toEqual([
        'Public',
        'Emergency',
        'Alice',
        'Summit Repeater',
      ]);

      // "Unread" tab shows only conversations with unread messages
      await clickMainTab(listEl, 'Unread');
      expect(getRenderedNames(listEl)).toEqual(['Emergency', 'Alice']);

      // "DMs" tab shows only contacts
      await clickMainTab(listEl, 'DMs');
      expect(getRenderedNames(listEl)).toEqual(['Alice', 'Summit Repeater']);

      // "Channels" tab shows only channels
      await clickMainTab(listEl, 'Channels');
      expect(getRenderedNames(listEl)).toEqual(['Public', 'Emergency']);
    });
  });

  describe('DM type sub-filter bar (.type-bar)', () => {
    it('hides .type-bar until DMs is active', async () => {
      const listEl = await mountList([
        makeChannel(0, 'Public'),
        makeContact('111111aaaaaa', 'Alice', 1),
        makeContact('222222bbbbbb', 'Hill Repeater', 2),
      ]);

      expect(listEl.shadowRoot!.querySelector('.type-bar')).toBeNull();

      await clickMainTab(listEl, 'Channels');
      expect(listEl.shadowRoot!.querySelector('.type-bar')).toBeNull();

      await clickMainTab(listEl, 'Unread');
      expect(listEl.shadowRoot!.querySelector('.type-bar')).toBeNull();

      await clickMainTab(listEl, 'DMs');
      const typeBar = listEl.shadowRoot!.querySelector('.type-bar')!;
      expect(typeBar).not.toBeNull();
      expect(typeBar.getAttribute('role')).toBe('group');

      const repeaterBtn = typeBar.querySelector<HTMLButtonElement>('.repeater')!;
      expect(repeaterBtn.getAttribute('aria-pressed')).toBe('false');

      repeaterBtn.click();
      await listEl.updateComplete;
      expect(repeaterBtn.getAttribute('aria-pressed')).toBe('true');
    });

    it('counts and filters type 0 and type 1 contacts together as Clients and handles out-of-bounds types safely', async () => {
      const listEl = await mountList([
        makeChannel(0, 'Public'),
        makeContact('000000aaaaaa', 'Zero Client', 0),
        makeContact('111111aaaaaa', 'One Client', 1),
        makeContact('222222bbbbbb', 'Summit Repeater', 2),
        makeContact('333333cccccc', 'Valley Room', 3),
        makeContact('444444dddddd', 'Weather Sensor', 4),
        makeContact('555555eeeeee', 'Unknown Future Node', 5),
      ]);

      await clickMainTab(listEl, 'DMs');

      const typeButtons = Array.from(
        listEl.shadowRoot!.querySelectorAll<HTMLButtonElement>('.type-bar .filter-btn'),
      );

      // Type 0 + Type 1 combine into Clients (2); out-of-bounds type 5 does not crash
      expect(typeButtons.map((b) => b.textContent?.replace(/\s+/g, ' ').trim())).toEqual([
        'Clients (2)',
        'Repeaters (1)',
        'Room Servers (1)',
        'Sensors (1)',
      ]);

      // Type 0 contact gets the .client avatar class
      const zeroAvatar = Array.from(
        listEl.shadowRoot!.querySelectorAll('.conversation-item'),
      )
        .find((item) => item.querySelector('.conversation-name')?.textContent?.trim() === 'Zero Client')
        ?.querySelector('.conversation-avatar');
      expect(zeroAvatar?.classList.contains('client')).toBe(true);

      // Clicking Clients shows both type 0 and type 1 contacts
      typeButtons[0].click();
      await listEl.updateComplete;
      expect(getRenderedNames(listEl)).toEqual(['Zero Client', 'One Client']);

      // Clicking Clients again toggles off to show all DMs
      typeButtons[0].click();
      await listEl.updateComplete;
      expect(getRenderedNames(listEl)).toHaveLength(6);
    });

    it('clears the active type filter when leaving DMs and returning to DMs', async () => {
      const listEl = await mountList([
        makeChannel(0, 'Public'),
        makeContact('111111aaaaaa', 'Alice', 1),
        makeContact('222222bbbbbb', 'Summit Repeater', 2),
      ]);

      await clickMainTab(listEl, 'DMs');
      listEl.shadowRoot!.querySelector<HTMLButtonElement>('.type-bar .repeater')!.click();
      await listEl.updateComplete;
      expect(getRenderedNames(listEl)).toEqual(['Summit Repeater']);

      // Leave DMs -> switch to All
      await clickMainTab(listEl, 'All');
      expect(listEl.shadowRoot!.querySelector('.type-bar')).toBeNull();

      // Return to DMs -> type filter is cleared so all DMs show and button is unpressed
      await clickMainTab(listEl, 'DMs');
      expect(getRenderedNames(listEl)).toEqual(['Alice', 'Summit Repeater']);
      const freshRepeaterBtn = listEl.shadowRoot!.querySelector<HTMLButtonElement>(
        '.type-bar .repeater',
      )!;
      expect(freshRepeaterBtn.getAttribute('aria-pressed')).toBe('false');
    });

    it('clears the active type filter automatically when that type has no chats left', async () => {
      const alice = makeContact('111111aaaaaa', 'Alice', 1);
      const repeater = makeContact('222222bbbbbb', 'Summit Repeater', 2);
      const listEl = await mountList([alice, repeater]);

      await clickMainTab(listEl, 'DMs');
      listEl.shadowRoot!.querySelector<HTMLButtonElement>('.type-bar .repeater')!.click();
      await listEl.updateComplete;
      expect(getRenderedNames(listEl)).toEqual(['Summit Repeater']);

      // Remove the only repeater from conversations
      listEl.conversations = [alice];
      await listEl.updateComplete;

      // Filter resets automatically instead of leaving an empty list with no active button
      expect(getRenderedNames(listEl)).toEqual(['Alice']);
      expect(listEl.shadowRoot!.querySelector('.type-bar .repeater')).toBeNull();
    });

    it('does not render .type-bar when there are zero DMs', async () => {
      const listEl = await mountList([makeChannel(0, 'Public')]);

      await clickMainTab(listEl, 'DMs');
      expect(listEl.shadowRoot!.querySelector('.type-bar')).toBeNull();
    });
  });
});

