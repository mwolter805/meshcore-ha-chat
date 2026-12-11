// @vitest-environment happy-dom

// Spam filter in the panel: hidden messages stay out of the chat until the
// eye button is on, do not count as new, come back after a rule change
// without reloading, and only administrators get the controls that change
// rules.

import { afterEach, describe, expect, it, vi } from 'vitest';
import { html, render } from 'lit';

vi.mock('../src/chat/entity-resolver', () => ({
  discoverChannelEntity: vi.fn((_h: unknown, _c: unknown, idx: number) => `binary_sensor.meshcore_aa_ch_${idx}_messages`),
  discoverContactEntity: vi.fn((_h: unknown, _c: unknown, p: string) => `binary_sensor.meshcore_aa_${p}_messages`),
}));

import '../src/pages/chat-page';
import '../src/components/message-bubble';
import '../src/components/message-search';
import '../src/components/spam-filter-card';
import { MessageStore, SPAM_RULES_UPDATED_EVENT } from '../src/chat/message-store';
import { UnreadController } from '../src/chat/unread-controller';
import type { RelayEvent } from '../src/chat/event-relay';
import type { Channel, ChatMessage, HomeAssistant, MessageGroup, PanelConfig, StoredMessage } from '../src/types';

const CHAN = 'binary_sensor.meshcore_aa_ch_0_messages';

function stored(id: string, text: string, hidden = false, outgoing = false): StoredMessage {
  return {
    id, text, sender: 'Peer', timestamp: `2026-12-10T10:0${id.slice(-1)}:00`,
    message_type: 'channel', outgoing, rx_log_data: [], delivery_status: 'sent',
    ...(hidden ? { hidden: true } : {}),
  };
}

type Ws = Record<string, unknown>;

function makeHass(opts: {
  admin?: boolean;
  onWs?: (msg: Ws) => unknown;
  relay?: Array<{ cb: (e: RelayEvent) => void; msg: Ws }>;
}): HomeAssistant & { calls: Ws[] } {
  const calls: Ws[] = [];
  return {
    calls,
    states: {},
    entities: {},
    callApi: async () => ({}) as never,
    callService: async () => {},
    callWS: (async (msg: Ws) => {
      calls.push(msg);
      const out = opts.onWs?.(msg);
      if (out instanceof Error) throw { message: out.message };
      return out ?? { messages: [], has_more: false };
    }) as HomeAssistant['callWS'],
    connection: {
      subscribeEvents: async () => () => {},
      subscribeMessage: (async (cb: (e: RelayEvent) => void, msg: Ws) => {
        opts.relay?.push({ cb, msg });
        return () => {};
      }) as HomeAssistant['connection']['subscribeMessage'],
    },
    themes: { darkMode: false },
    language: 'en',
    locale: {},
    dockedSidebar: 'auto',
    user: { is_admin: opts.admin ?? false },
  } as HomeAssistant & { calls: Ws[] };
}

const config = { node_name: 'Me', node_prefix: 'aa', entry_id: 'radio-a', max_messages: 500 } as PanelConfig;
const flush = () => new Promise((r) => setTimeout(r, 0));
let containers: HTMLElement[] = [];
afterEach(() => { containers.forEach((c) => c.remove()); containers = []; });

function mount(template: unknown): HTMLElement {
  const c = document.createElement('div');
  document.body.appendChild(c);
  containers.push(c);
  render(template, c);
  return c;
}

// ─── message store ──────────────────────────────────────────────────

describe('message store and hidden messages', () => {
  function store(hass: HomeAssistant) {
    const s = new MessageStore(config) as any;
    s._hass = hass;
    s._active = true;
    s._entityId = CHAN;
    return s;
  }

  it('a hidden live message is kept, counted as hidden and never as new', async () => {
    const relay: Array<{ cb: (e: RelayEvent) => void; msg: Ws }> = [];
    const s = store(makeHass({ relay }));
    s._hasOlderMessages = true; // no follow-up fetch
    await s._subscribeRealtime(CHAN);
    const live = relay.find((r) => (r.msg.events as string[]).includes('meshcore_message'))!;
    live.cb({ event_type: 'meshcore_message', data: { entity_id: CHAN, sender_name: 'P', message: 'spam', timestamp: 't1', hidden: true } });
    expect(s.messages[0].hidden).toBe(true);
    expect(s.hiddenCount).toBe(1);
    expect(s.newMessagesWhileAway).toBe(0);
    // Control: the same message without the mark ticks the counter.
    live.cb({ event_type: 'meshcore_message', data: { entity_id: CHAN, sender_name: 'P', message: 'hello', timestamp: 't2' } });
    expect(s.newMessagesWhileAway).toBe(1);
    s.destroy();
  });

  it('takes the hidden count from a fetch and keeps the mark on messages', async () => {
    const s = store(makeHass({
      onWs: () => ({ messages: [stored('m1', 'spam', true), stored('m2', 'hi')], has_more: false, hidden_count: 3 }),
    }));
    await s._fetchMessages(CHAN);
    expect(s.hiddenCount).toBe(3);
    expect(s.messages.map((m: ChatMessage) => [m.id, m.hidden === true])).toEqual([['m1', true], ['m2', false]]);
    s.destroy();
  });

  it('re-checks the loaded messages in place when this radio\'s rules change', async () => {
    const relay: Array<{ cb: (e: RelayEvent) => void; msg: Ws }> = [];
    let hiddenNow = ['m2'];
    const hass = makeHass({
      relay,
      onWs: (msg) => msg.type === 'meshcore_chat/check_hidden'
        ? { hidden: (msg.ids as string[]).filter((i) => hiddenNow.includes(i)), hidden_count: hiddenNow.length }
        : undefined,
    });
    const s = store(hass);
    s._messages = [
      { id: 'm1', sender: 'P', text: 'a', timestamp: new Date(1), isOutgoing: false, isSystem: false, raw: 'a', mentions: [], hidden: true },
      { id: 'm2', sender: 'P', text: 'b', timestamp: new Date(2), isOutgoing: false, isSystem: false, raw: 'b', mentions: [] },
    ];
    const before = s._messages[0];
    await s._subscribeRealtime(CHAN);
    const rules = relay.find((r) => (r.msg.events as string[]).includes(SPAM_RULES_UPDATED_EVENT))!;
    expect(rules.msg).toEqual({ type: 'meshcore_chat/subscribe_events', events: [SPAM_RULES_UPDATED_EVENT], entry_id: 'radio-a' });

    rules.cb({ event_type: SPAM_RULES_UPDATED_EVENT, data: { entry_id: 'radio-b' } });
    await flush();
    expect(hass.calls.filter((c) => c.type === 'meshcore_chat/check_hidden')).toHaveLength(0);

    rules.cb({ event_type: SPAM_RULES_UPDATED_EVENT, data: { entry_id: 'radio-a' } });
    await flush();
    expect(s.messages.map((m: ChatMessage) => m.hidden === true)).toEqual([false, true]);
    expect(s.messages[0]).toBe(before); // same objects: the list is not rebuilt
    expect(s.hiddenCount).toBe(1);
    hiddenNow = [];
    s.destroy();
  });

  it('re-checks more than 1,000 loaded messages in calls of at most 1,000 ids', async () => {
    const hass = makeHass({
      onWs: (msg) => {
        const ids = msg.ids as string[];
        if (ids.length > 1000) throw new Error('backend refuses more than 1000 ids');
        return { hidden: ids.filter((i) => i === 'm0' || i === 'm1400'), hidden_count: 2 };
      },
    });
    const s = store(hass);
    s._messages = Array.from({ length: 1500 }, (_, i) => ({
      id: `m${i}`, sender: 'P', text: 't', timestamp: new Date(i), isOutgoing: false, isSystem: false, raw: 't', mentions: [],
    }));
    await s.refreshHidden();
    const sizes = hass.calls.map((c) => (c.ids as string[]).length);
    expect(sizes).toEqual([1000, 500]);
    expect(s.messages.filter((m: ChatMessage) => m.hidden).map((m: ChatMessage) => m.id)).toEqual(['m0', 'm1400']);
    expect(s.hiddenCount).toBe(2);
    s.destroy();
  });

  it('keeps the hidden mark of messages that arrive while the re-check waits', async () => {
    const msg = (id: string, hidden?: boolean): ChatMessage => ({
      id, sender: 'P', text: 't', timestamp: new Date(0), isOutgoing: false, isSystem: false, raw: 't', mentions: [],
      ...(hidden ? { hidden } : {}),
    });
    let s: ReturnType<typeof store>;
    const hass = makeHass({
      onWs: (m) => {
        // Between the two chunks an older page arrives, already marked by the server.
        if ((m.ids as string[])[0] === 'm0') s._messages = [msg('old1', true), ...s._messages];
        return { hidden: [], hidden_count: 1 };
      },
    });
    s = store(hass);
    s._messages = Array.from({ length: 1200 }, (_, i) => msg(`m${i}`));
    await s.refreshHidden();
    expect(hass.calls).toHaveLength(2);
    expect(s.messages.find((m: ChatMessage) => m.id === 'old1')?.hidden).toBe(true);
    s.destroy();
  });
});

// ─── chat page ──────────────────────────────────────────────────────

async function mountChat(hass: HomeAssistant) {
  const unread = new UnreadController();
  unread.ingestBackendData({ unread: {}, last_read: {} }, null);
  const c = mount(html`
    <meshcore-chat-page .hass=${hass} .config=${config}
      .conversations=${[{ channel_idx: 0, name: 'Ch0' }, { channel_idx: 1, name: 'Ch1' }] as unknown as Channel[]}
      .unread=${unread} .selectedId=${null} .narrow=${false}></meshcore-chat-page>`);
  const page = c.querySelector('meshcore-chat-page') as any;
  await page.updateComplete;
  page.selectedId = '0';
  await page.updateComplete;
  await flush();
  await page.updateComplete;
  return page;
}

function shownTexts(page: any): string[] {
  const bubbles = Array.from(page.shadowRoot.querySelectorAll('meshcore-message-bubble')) as any[];
  return bubbles.flatMap((b) => (b.group as MessageGroup).messages.map((m) => m.text));
}

describe('chat page: the eye button', () => {
  const ws = (msg: Ws) => msg.type === 'meshcore_chat/get_stored_messages'
    ? { messages: [stored('m1', 'spam', true), stored('m2', 'hello'), stored('m3', 'mine', false, true)], has_more: false, hidden_count: 1 }
    : undefined;

  it('leaves hidden messages out until it is on, then shows them dimmed, and turns off on a conversation change', async () => {
    const page = await mountChat(makeHass({ onWs: ws }));
    expect(shownTexts(page)).toEqual(['hello', 'mine']);
    const toggle = page.shadowRoot.querySelector('.hidden-toggle') as HTMLButtonElement;
    expect(toggle.querySelector('.hidden-dot')).not.toBeNull();
    expect(toggle.getAttribute('aria-pressed')).toBe('false');

    toggle.click();
    await page.updateComplete;
    expect(shownTexts(page)).toEqual(['spam', 'hello', 'mine']);
    const spamBubble = Array.from(page.shadowRoot.querySelectorAll('meshcore-message-bubble') as NodeListOf<any>)
      .find((b) => b.group.messages[0].text === 'spam')!;
    await spamBubble.updateComplete;
    expect(spamBubble.shadowRoot.querySelector('.bubble.hidden-msg')).not.toBeNull();

    page.selectedId = '1';
    await page.updateComplete;
    expect(page._showHidden).toBe(false);
  });

  it('turns off when a search result opens another conversation, unless that result is hidden', async () => {
    const page = await mountChat(makeHass({ onWs: ws }));
    const jump = (entityId: string, hidden: boolean) =>
      page._onSearchResultSelected(new CustomEvent('result-selected', { detail: { entityId, hidden } }));

    page._showHidden = true;
    jump('binary_sensor.meshcore_aa_ch_1_messages', true);
    expect(page._showHidden).toBe(true);

    jump(page._currentEntityId, false); // same conversation: unchanged
    expect(page._showHidden).toBe(true);

    jump('binary_sensor.meshcore_aa_ch_0_messages', false);
    expect(page._showHidden).toBe(false);
  });

  it('search asks for hidden messages only while the eye button is on', async () => {
    const page = await mountChat(makeHass({ onWs: ws }));
    page._searchOpen = true;
    await page.updateComplete;
    const search = page.shadowRoot.querySelector('meshcore-message-search') as any;
    expect(search.includeHidden).toBe(false);
    page._showHidden = true;
    await page.updateComplete;
    expect(search.includeHidden).toBe(true);
  });

  it('offers "Hide this sender" to administrators only and saves an exact-name rule', async () => {
    const admin = makeHass({ admin: true, onWs: ws });
    const page = await mountChat(admin);
    const bubble = page.shadowRoot.querySelector('meshcore-message-bubble') as any;
    expect(bubble.canHide).toBe(true);
    bubble.dispatchEvent(new CustomEvent('hide-sender', { detail: { sender: 'Peer' }, bubbles: true, composed: true }));
    await flush();
    expect(admin.calls).toContainEqual({ type: 'meshcore_chat/save_spam_rule', entry_id: 'radio-a', exact_sender: 'Peer' });

    const plainPage = await mountChat(makeHass({ admin: false, onWs: ws }));
    const plainBubble = plainPage.shadowRoot.querySelector('meshcore-message-bubble') as any;
    expect(plainBubble.canHide).toBe(false);
  });
});

// ─── message bubble ─────────────────────────────────────────────────

describe('message bubble: Hide this sender', () => {
  function group(msg: Partial<ChatMessage>): MessageGroup {
    const m = { id: 'x', sender: 'Room', text: 't', timestamp: new Date(), isOutgoing: false, isSystem: false, raw: 't', mentions: [], ...msg } as ChatMessage;
    return { sender: m.sender, isOutgoing: false, isSystem: false, messages: [m], startTime: m.timestamp, endTime: m.timestamp };
  }

  async function openDialog(canHide: boolean, msg: Partial<ChatMessage>) {
    const c = mount(html`<meshcore-message-bubble .group=${group(msg)} .canHide=${canHide}></meshcore-message-bubble>`);
    const b = c.querySelector('meshcore-message-bubble') as any;
    await b.updateComplete;
    (b.shadowRoot.querySelector('.bubble') as HTMLElement).click();
    await b.updateComplete;
    const buttons = Array.from(b.shadowRoot.querySelectorAll('.message-dialog-action')) as HTMLButtonElement[];
    return { b, hide: buttons.find((x) => x.textContent?.includes('Hide this sender')) };
  }

  it('hides a room post by its writer', async () => {
    const { b, hide } = await openDialog(true, { author: 'Dana', signature: 'a1b2c3d4' });
    const got: string[] = [];
    b.addEventListener('hide-sender', (e: CustomEvent) => got.push(e.detail.sender));
    hide!.click();
    expect(got).toEqual(['Dana']);
  });

  it('is not offered without permission or on own messages', async () => {
    expect((await openDialog(false, {})).hide).toBeUndefined();
    expect((await openDialog(true, { isOutgoing: true })).hide).toBeUndefined();
  });
});

// ─── message search ─────────────────────────────────────────────────

describe('message search: include_hidden', () => {
  async function searchWith(includeHidden: boolean) {
    const hass = makeHass({ onWs: () => ({ results: [] }) });
    const c = mount(html`<meshcore-message-search .hass=${hass} .entityId=${CHAN} .includeHidden=${includeHidden}></meshcore-message-search>`);
    const el = c.querySelector('meshcore-message-search') as any;
    await el.updateComplete;
    el._query = 'hello';
    await el._doSearch();
    return hass.calls[0];
  }

  it('sends include_hidden only when on (an older backend refuses unknown fields)', async () => {
    expect(await searchWith(true)).toMatchObject({ include_hidden: true });
    expect(await searchWith(false)).not.toHaveProperty('include_hidden');
  });
});

// ─── settings card ──────────────────────────────────────────────────

describe('Spam filter card', () => {
  const rule = {
    id: 'r1', field: 'text', pattern: 'crypto', enabled: true, paused: false, paused_at: null,
    status: 'active', refused_reason: null,
  };

  async function card(admin: boolean, onWs?: (msg: Ws) => unknown) {
    const hass = makeHass({
      admin,
      onWs: (msg) => onWs?.(msg) ?? (msg.type === 'meshcore_chat/get_spam_rules'
        ? { rules: [rule], limits: { max_rules: 50, max_pattern_length: 200 } }
        : { rule }),
    });
    const c = mount(html`<meshcore-spam-filter-card .hass=${hass} .entryId=${'radio-a'}></meshcore-spam-filter-card>`);
    const el = c.querySelector('meshcore-spam-filter-card') as any;
    await el.updateComplete;
    await flush();
    await el.updateComplete;
    return { el, hass };
  }

  it('lets an administrator add a rule and shows why one was refused', async () => {
    const { el, hass } = await card(true, (msg) =>
      msg.type === 'meshcore_chat/save_spam_rule' && msg.pattern === 'a{9999999}'
        ? new Error('The pattern repeats too much to check safely.')
        : undefined);
    expect(el.shadowRoot.textContent).toContain('crypto');
    el._pattern = 'airdrop';
    await el._add();
    expect(hass.calls).toContainEqual({ type: 'meshcore_chat/save_spam_rule', entry_id: 'radio-a', pattern: 'airdrop', field: 'text' });
    el._pattern = 'a{9999999}';
    await el._add();
    await el.updateComplete;
    expect(el.shadowRoot.querySelector('[role="alert"]')?.textContent).toContain('repeats too much');
  });

  it('shows the rules to everyone but the controls only to administrators', async () => {
    const { el } = await card(false);
    expect(el.shadowRoot.textContent).toContain('crypto');
    expect(el.shadowRoot.querySelector('.add-row')).toBeNull();
    expect(el.shadowRoot.querySelectorAll('button')).toHaveLength(0);
    expect(el.shadowRoot.textContent).toContain('Only administrators can change these rules.');
  });
});
