// @vitest-environment happy-dom

// Conversation notifications in the panel: the bell in a conversation's
// header (Off, Mentions only, All, and the first-time phone choice), the
// "reading this conversation" hold that keeps an open conversation quiet,
// the Settings tab card, and a notification link that opens its
// conversation.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../src/components/conversation-bell';
import '../src/components/notifications-card';
import '../src/meshcore-chat-panel';
import {
  conversationKey,
  resetNotificationSettingsForTest,
} from '../src/chat/notification-settings';
import type { NotificationSettings } from '../src/api';

type Ws = Record<string, unknown>;

interface Fake {
  hass: Record<string, unknown>;
  calls: Ws[];
  holds: Ws[];
  ended: Ws[];
  settings: NotificationSettings;
}

const PIXEL = { service: 'mobile_app_pixel', name: 'Pixel' };
const PREFIX = 'a1b2c3d4e5f6';

function fake(initial: Partial<NotificationSettings> = {}, opts: { noBackend?: boolean } = {}): Fake {
  const calls: Ws[] = [];
  const holds: Ws[] = [];
  const ended: Ws[] = [];
  const f: Fake = {
    calls,
    holds,
    ended,
    settings: { service: null, sender_only: false, bells: {}, phones: [PIXEL], ...initial },
    hass: {},
  };
  f.hass = {
    states: {},
    callService: vi.fn(async () => ({})),
    callWS: vi.fn(async (msg: Ws) => {
      calls.push(msg);
      if (opts.noBackend && String(msg.type).includes('notification')) {
        throw { code: 'unknown_command', message: 'Unknown command.' };
      }
      switch (msg.type) {
        case 'meshcore_chat/get_notification_settings':
          return f.settings;
        case 'meshcore_chat/set_notification_settings':
          if ('service' in msg) f.settings = { ...f.settings, service: msg.service as string | null };
          if ('sender_only' in msg) f.settings = { ...f.settings, sender_only: !!msg.sender_only };
          return f.settings;
        case 'meshcore_chat/set_conversation_bell': {
          if (!f.settings.service && msg.level !== 'off') {
            throw { code: 'invalid_format', message: 'Choose a phone for notifications first.' };
          }
          const key = conversationKey(msg.entry_id as string, msg.kind as 'contact', String(msg.chat));
          const bells = { ...f.settings.bells };
          if (msg.level === 'off') delete bells[key];
          else bells[key] = msg.level as 'all';
          f.settings = { ...f.settings, bells };
          return f.settings;
        }
        case 'meshcore_chat/get_devices':
          return {
            devices: [
              { entry_id: 'radio-a', name: 'Base', pubkey_prefix: 'aaaaaa', connected: true },
              { entry_id: 'radio-b', name: 'Other', pubkey_prefix: 'bbbbbb', connected: false },
            ],
          };
        case 'meshcore_chat/get_contacts':
          return { contacts: [{ pubkey_prefix: PREFIX, adv_name: 'Alice', added_to_node: true }] };
        case 'meshcore_chat/get_channels':
          return { channels: [{ channel_idx: 2, name: 'Hikers' }] };
        default:
          return {};
      }
    }),
    connection: {
      subscribeEvents: async () => () => {},
      subscribeMessage: async (_cb: unknown, msg: Ws) => {
        if (msg.type === 'meshcore_chat/subscribe_viewing') {
          if (opts.noBackend) throw { code: 'unknown_command' };
          holds.push(msg);
          return () => { ended.push(msg); };
        }
        return () => {};
      },
    },
  };
  return f;
}

type Bell = HTMLElement & {
  hass?: unknown; entryId: string; kind: string; chat: string;
  updateComplete: Promise<unknown>;
};

const flush = () => new Promise((r) => setTimeout(r, 0));

async function mountBell(f: Fake, kind = 'contact', chat = PREFIX): Promise<Bell> {
  const bell = document.createElement('meshcore-conversation-bell') as Bell;
  bell.hass = f.hass;
  bell.entryId = 'radio-a';
  bell.kind = kind;
  bell.chat = chat;
  document.body.appendChild(bell);
  await flush();
  await bell.updateComplete;
  return bell;
}

function q<T extends Element = HTMLElement>(el: Element, sel: string): T | null {
  return el.shadowRoot!.querySelector<T>(sel);
}

async function settle(el: { updateComplete: Promise<unknown> }) {
  await flush();
  await el.updateComplete;
  await flush();
  await el.updateComplete;
}

beforeEach(() => { resetNotificationSettingsForTest(); });
afterEach(() => {
  document.body.innerHTML = '';
  window.history.replaceState(null, '', '/');
});

describe('conversation bell', () => {
  it('shows nothing when the backend has no notifications', async () => {
    const f = fake({}, { noBackend: true });
    const bell = await mountBell(f);
    expect(q(bell, 'button.bell')).toBeNull();
  });

  it('shows the saved level for this conversation', async () => {
    const key = conversationKey('radio-a', 'contact', PREFIX);
    const f = fake({ service: PIXEL.service, bells: { [key]: 'mentions' } });
    const bell = await mountBell(f);
    const button = q(bell, 'button.bell')!;
    expect(button.getAttribute('aria-label')).toBe('Notifications: Mentions only');
    expect(q(bell, '.at')).not.toBeNull();
  });

  it('asks for a phone first, then saves the chosen level', async () => {
    const f = fake();
    const bell = await mountBell(f);
    q(bell, 'button.bell')!.click();
    await settle(bell);

    const options = [...bell.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.option')];
    expect(options.map((o) => o.textContent!.replace('✓', '').trim())).toEqual(['All messages', 'Mentions only', 'Off']);
    // Off is the current level and is marked as chosen.
    expect(options.map((o) => o.getAttribute('aria-checked'))).toEqual(['false', 'false', 'true']);
    expect(options[0].disabled).toBe(true);
    expect(options[1].disabled).toBe(true);

    const select = q<HTMLSelectElement>(bell, 'select#phone')!;
    select.value = PIXEL.service;
    select.dispatchEvent(new Event('change'));
    await settle(bell);
    expect(f.settings.service).toBe(PIXEL.service);
    expect(q(bell, 'select#phone')).toBeNull();

    const all = bell.shadowRoot!.querySelectorAll<HTMLButtonElement>('button.option')[0];
    expect(all.disabled).toBe(false);
    all.click();
    await settle(bell);
    const bellCall = f.calls.find((c) => c.type === 'meshcore_chat/set_conversation_bell')!;
    expect(bellCall).toMatchObject({ entry_id: 'radio-a', kind: 'contact', chat: PREFIX, level: 'all' });
    expect(q(bell, '.menu')).toBeNull();
    expect(q(bell, 'button.bell')!.getAttribute('aria-label')).toBe('Notifications: All messages');
  });

  it('explains how to add a phone when the user has none', async () => {
    const f = fake({ phones: [] });
    const bell = await mountBell(f);
    q(bell, 'button.bell')!.click();
    await settle(bell);
    expect(q(bell, '.note')!.textContent).toContain('install the Home Assistant app');
    expect(q(bell, 'select#phone')).toBeNull();
  });

  it('holds the conversation open while shown and releases it when closed', async () => {
    const f = fake();
    const bell = await mountBell(f, 'channel', '2');
    expect(f.holds).toEqual([
      { type: 'meshcore_chat/subscribe_viewing', entry_id: 'radio-a', kind: 'channel', chat: '2' },
    ]);

    // Switching conversation ends the old hold and starts a new one.
    bell.chat = '3';
    await settle(bell);
    expect(f.ended.map((m) => m.chat)).toEqual(['2']);
    expect(f.holds.map((m) => m.chat)).toEqual(['2', '3']);

    bell.remove();
    expect(f.ended.map((m) => m.chat)).toEqual(['2', '3']);
  });

  it('releases the hold while the browser tab is hidden', async () => {
    const f = fake();
    await mountBell(f);
    expect(f.holds).toHaveLength(1);
    const state = vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    expect(f.ended).toHaveLength(1);
    state.mockReturnValue('visible');
    document.dispatchEvent(new Event('visibilitychange'));
    await flush();
    expect(f.holds).toHaveLength(2);
    state.mockRestore();
  });
});

describe('Settings tab notifications card', () => {
  type Card = HTMLElement & { hass?: unknown; updateComplete: Promise<unknown> };

  async function mountCard(f: Fake): Promise<Card> {
    const card = document.createElement('meshcore-notifications-card') as Card;
    card.hass = f.hass;
    document.body.appendChild(card);
    await settle(card);
    return card;
  }

  it('lists only the user\'s phones and saves the phone and text choice', async () => {
    const f = fake({ service: PIXEL.service });
    const card = await mountCard(f);
    const select = q<HTMLSelectElement>(card, 'select#notify-phone')!;
    const labels = [...select.options].map((o) => o.textContent!.trim());
    expect(labels).toEqual(['No phone (notifications off)', 'Pixel']);
    expect(select.querySelector('option[selected]')!.getAttribute('value')).toBe(PIXEL.service);

    const box = q<HTMLInputElement>(card, 'input[type=checkbox]')!;
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    await settle(card);
    expect(f.calls).toContainEqual({ type: 'meshcore_chat/set_notification_settings', sender_only: true });
  });

  it('shows nothing with an older backend', async () => {
    const card = await mountCard(fake({}, { noBackend: true }));
    expect(q(card, '.device-section')).toBeNull();
  });
});

describe('opening a conversation from a notification link', () => {
  type Panel = HTMLElement & {
    hass?: unknown;
    updateComplete: Promise<unknown>;
    _selectedEntryId: string | null;
    _pendingChatTarget: string | null;
    _activeTab: string;
  };

  async function mountPanel(f: Fake): Promise<Panel> {
    const panel = document.createElement('meshcore-chat-panel') as unknown as Panel;
    panel.hass = f.hass;
    document.body.appendChild(panel);
    for (let i = 0; i < 6; i++) await settle(panel);
    return panel;
  }

  it('selects the radio and the contact, then clears the address', async () => {
    window.history.replaceState(null, '', `/meshcore-chat?entry=radio-b&kind=contact&chat=${PREFIX.toUpperCase()}`);
    const panel = await mountPanel(fake());
    expect(panel._selectedEntryId).toBe('radio-b');
    expect(panel._pendingChatTarget).toBe(PREFIX);
    expect(panel._activeTab).toBe('chat');
    expect(window.location.search).toBe('');
  });

  it('follows a link that arrives while the panel is open', async () => {
    const panel = await mountPanel(fake());
    expect(panel._selectedEntryId).toBe('radio-a');
    window.history.replaceState(null, '', '/meshcore-chat?entry=radio-a&kind=channel&chat=2');
    window.dispatchEvent(new Event('location-changed'));
    for (let i = 0; i < 3; i++) await settle(panel);
    expect(panel._pendingChatTarget).toBe('2');
  });

  it('opens the linked conversation again after the user moved to another one', async () => {
    window.history.replaceState(null, '', '/meshcore-chat?entry=radio-a&kind=channel&chat=2');
    const panel = await mountPanel(fake());
    const page = () => panel.shadowRoot!.querySelector('meshcore-chat-page') as HTMLElement & { selectedId: string | null };
    expect(page().selectedId).toBe('2');

    // The user taps another conversation in the list.
    page().selectedId = PREFIX;
    window.history.replaceState(null, '', '/meshcore-chat?entry=radio-a&kind=channel&chat=2');
    window.dispatchEvent(new Event('location-changed'));
    for (let i = 0; i < 3; i++) await settle(panel);
    expect(page().selectedId).toBe('2');
  });

  it('on a phone, opens the linked conversation even when the list is showing after Back', async () => {
    window.history.replaceState(null, '', '/meshcore-chat?entry=radio-a&kind=channel&chat=2');
    const panel = await mountPanel(fake());
    const page = () => panel.shadowRoot!.querySelector('meshcore-chat-page') as HTMLElement & {
      selectedId: string | null; narrow: boolean; updateComplete: Promise<unknown>;
    };
    page().narrow = true;
    await page().updateComplete;
    expect(page().shadowRoot!.querySelector('.narrow-full')).not.toBeNull();

    // The user taps Back to the list; the same conversation is still chosen.
    (page().shadowRoot!.querySelector('.back-button') as HTMLButtonElement).click();
    await page().updateComplete;
    expect(page().shadowRoot!.querySelector('.narrow-list-only')).not.toBeNull();

    window.history.replaceState(null, '', '/meshcore-chat?entry=radio-a&kind=channel&chat=2');
    window.dispatchEvent(new Event('location-changed'));
    for (let i = 0; i < 3; i++) await settle(panel);
    await page().updateComplete;
    expect(page().shadowRoot!.querySelector('.narrow-full')).not.toBeNull();
  });

  it('ignores a link to an unknown radio or conversation', async () => {
    window.history.replaceState(null, '', '/meshcore-chat?entry=gone&kind=channel&chat=2');
    const panel = await mountPanel(fake());
    expect(panel._selectedEntryId).toBe('radio-a');
    expect(panel._pendingChatTarget).toBeNull();

    window.history.replaceState(null, '', '/meshcore-chat?entry=radio-a&kind=channel&chat=9');
    window.dispatchEvent(new Event('location-changed'));
    for (let i = 0; i < 3; i++) await settle(panel);
    expect(panel._pendingChatTarget).toBeNull();
  });
});
