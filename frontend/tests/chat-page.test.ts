// @vitest-environment happy-dom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { html, render } from 'lit';

// Mock the api module — chat-page imports sendDirectMessage /
// sendChannelMessage from '../api', and message-store imports
// `getMessagesAround` from the same module (mocked here so
// anchor-based opens don't hit a real network path). Since the
// read-progress machine moved into UnreadController, chat-page no longer calls `markConversationRead` directly — the
// mark-read WS round-trip is the panel's job, fired via the
// controller's `requestMarkRead` — but the export is kept in the
// mock factory since other consumers of '../api' may reference it.
vi.mock('../src/api', () => ({
  markConversationRead: vi.fn(async () => ({ success: true })),
  sendDirectMessage: vi.fn(async () => undefined),
  sendChannelMessage: vi.fn(async () => undefined),
  getMessagesAround: vi.fn(async () => ({
    messages: [],
    anchor_index: 0,
    has_more_before: false,
    has_more_after: false,
    anchor_found: false,
  })),
  // Consumed by manage-dialog (and channel-dialog beneath it), which
  // the region-scope chip test mounts via its click handler.
  getContacts: vi.fn(async () => []),
  getChannels: vi.fn(async () => []),
  getDeviceConfig: vi.fn(async () => null),
  getFloodScopes: vi.fn(async () => []),
  addContact: vi.fn(async () => ({ success: true })),
  removeContact: vi.fn(async () => ({ success: true })),
  removeChannel: vi.fn(async () => ({ success: true })),
  setChannel: vi.fn(async () => ({ success: true })),
}));

// Mock entity-resolver — chat-page calls discoverChannelEntity /
// discoverContactEntity to map a (selectedId, conversation) pair to a
// binary_sensor entity_id. The real implementation reads hass.states;
// stubbing it lets us drive the chat-page without populating the
// state map.
vi.mock('../src/chat/entity-resolver', () => ({
  discoverChannelEntity: vi.fn(
    (_hass: unknown, _config: unknown, idx: number) =>
      `binary_sensor.meshcore_aa_ch_${idx}_messages`,
  ),
  discoverContactEntity: vi.fn(
    (_hass: unknown, _config: unknown, prefix: string) =>
      `binary_sensor.meshcore_aa_${prefix.substring(0, 6)}_messages`,
  ),
}));

// Importing chat-page triggers the @customElement decorator side effect
// which registers <meshcore-chat-page>. Must come AFTER the vi.mock
// calls above so the module-graph references resolve to the mocked
// versions.
import '../src/pages/chat-page';
import type { ChatPage } from '../src/pages/chat-page';
// Resolves to the vi.mock factory above — used to assert on send calls.
import * as api from '../src/api';
import { ServiceCallError } from '../src/service-call-error';
import refusal from './fixtures/parent-traffic-refusal.json';
import { UnreadController } from '../src/chat/unread-controller';
import { writeMessageTime, writeShowHops } from '../src/components/chat-settings';
import type {
  Channel,
  ChatMessage,
  Contact,
  HassEvent,
  HomeAssistant,
  PanelConfig,
} from '../src/types';

// ─── Test fixtures ───────────────────────────────────────────────────────

function makeConfig(overrides: Partial<PanelConfig> = {}): PanelConfig {
  return {
    node_name: 'TestNode',
    node_prefix: 'aa',
    channel_entity_pattern: 'binary_sensor.meshcore_aa_ch_{idx}_messages',
    contact_entity_pattern: 'binary_sensor.meshcore_aa_{contact}_messages',
    recipient_type_entity: 'select.meshcore_recipient_type',
    channel_entity: 'select.meshcore_channel',
    contact_entity: 'select.meshcore_contact',
    domain_filter: 'meshcore',
    hours_to_show: 48,
    initial_hours: 1,
    max_messages: 500,
    show_date_separators: true,
    group_messages: true,
    group_timeout: 300,
    update_mode: 'auto',
    refresh_interval: 30,
    enable_cache: true,
    cache_ttl: 86400,
    cache_max_size: 5242880,
    entry_id: 'test-entry',
    ...overrides,
  };
}

/** Every `subscribeMessage` call the mock hass received, for relay tests. */
const relayCalls: Array<{
  cb: (event: unknown) => void;
  msg: Record<string, unknown>;
  unsubscribed: number;
}> = [];

function makeMockHass(): HomeAssistant {
  return {
    states: {},
    entities: {},
    callApi: async () => ({}) as never,
    callService: async () => {},
    callWS: vi.fn(async () => ({ messages: [], has_more: false })) as <T>(
      msg: Record<string, unknown>,
    ) => Promise<T>,
    connection: {
      subscribeEvents: async (
        _cb: (event: HassEvent) => void,
        _eventType: string,
      ): Promise<() => void> => () => {},
      subscribeMessage: async <_T>(
        _cb: (event: _T) => void,
        _msg: Record<string, unknown>,
      ): Promise<() => void> => {
        const call = { cb: _cb as (event: unknown) => void, msg: _msg, unsubscribed: 0 };
        relayCalls.push(call);
        return () => { call.unsubscribed++; };
      },
    },
    themes: { darkMode: false },
    language: 'en',
    locale: {},
    dockedSidebar: 'auto',
  };
}

function makeChannel(idx: number, name = `Ch${idx}`): Channel {
  return { channel_idx: idx, name } as unknown as Channel;
}
function makeContact(prefix: string, name = `Node ${prefix}`): Contact {
  return {
    public_key: prefix.padEnd(64, '0'),
    pubkey_prefix: prefix,
    adv_name: name,
    type: 1,
    added_to_node: true,
  } as unknown as Contact;
}


// Type-cast handle for reaching into chat-page's private fields. The
// runtime is plain JS so the cast is a TS-only hatch — same pattern as
// message-store.test.ts's `priv()`.
interface PrivateChatPage {
  _messageStore: {
    setConfig(config: unknown): void;
    setUserAtBottom(v: boolean): void;
    resetNewMessagesCounter(): void;
    loadNewerMessages(): Promise<void>;
    hasNewerMessages: boolean;
    loadingNewer: boolean;
    newMessagesWhileAway: number;
    messages: ChatMessage[];
    addOptimisticMessage(sender: string, text: string): string;
    _hasNewerMessages?: boolean;
    _newMessagesWhileAway?: number;
  } | null;
  _currentEntityId: string | null;
  _conversationResolved: boolean;
  _inputText: string;
  _sendMessage(): Promise<void>;
  _pendingScroll: 'bottom' | 'last-read' | null;
  _scrollInFlight: boolean;
  _onConversationSelected(): void;
  _onChatScroll(e: Event): void;
  // Still chat-page-owned, but reimplemented as a thin
  // DOM-fact gatherer that delegates the gates to the controller's
  // `onScrollState`. The read-progress machine itself (anchor, grace,
  // deferred timer, dedup, markReadFired) moved into UnreadController
  // — see unread-controller.test.ts for its unit coverage.
  _checkAndMarkReadIfAtBottom(): void;
  _isLastMessageVisible(): boolean;
  _jumpToBottom(): Promise<void>;
}
function priv(page: ChatPage): PrivateChatPage {
  return page as unknown as PrivateChatPage;
}

/**
 * Stub `_isLastMessageVisible` on the instance so chat-page's
 * geometric "last bubble visible" gate (Bug #2 fix) returns the value
 * we want for the test, regardless of whether happy-dom has rendered
 * actual message bubbles.
 *
 * Setting the property on the instance shadows the prototype method
 * — calls to `this._isLastMessageVisible()` from inside the class
 * resolve to the override.
 */
function stubLastMessageVisible(page: ChatPage, value: boolean): void {
  priv(page)._isLastMessageVisible = () => value;
}

/**
 * Clear the conversation-switch scroll-into-place state so pill-
 * visibility assertions reflect the post-settled state (viewport at
 * its intended position) rather than the brief in-flight window where
 * the pill is intentionally suppressed. The async test store-fetch
 * may leave `_pendingScroll` non-null at assertion time; this helper
 * pins both signals off.
 */
function clearScrollSettlingState(page: ChatPage): void {
  priv(page)._pendingScroll = null;
  priv(page)._scrollInFlight = false;
}

let containers: HTMLElement[] = [];

async function mountChatPage(opts: {
  selectedId?: string | null;
  conversations?: Array<Channel | Contact>;
  unreadCounts?: Record<string, number>;
  lastRead?: Record<string, string>;
} = {}): Promise<ChatPage> {
  const container = document.createElement('div');
  document.body.appendChild(container);
  containers.push(container);

  const hass = makeMockHass();
  const config = makeConfig();
  const conversations = opts.conversations ?? [makeChannel(0)];
  const unreadCounts = opts.unreadCounts ?? {};
  const lastRead = opts.lastRead ?? {};
  const selectedId = opts.selectedId ?? null;

  // chat-page is fed unread state through the panel-owned
  // `UnreadController` rather than `.unreadCounts` / `.lastRead`
  // props. Construct one, seed it with the test's backend snapshot,
  // and bind it. chat-page mirrors `lastRead` off the controller in
  // `connectedCallback`.
  //
  // The pill's cursor-at-tail query (`unread.cursorAtTail`)
  // reads the controller's authoritative `_lastRead` map, not
  // chat-page's mirror — so tests that simulate a cursor position
  // seed it via `page.unread.ingestBackendData({ unread, last_read })`
  // rather than assigning `page.lastRead` directly. (The mirror still
  // exists — the `updated()` late-arriving re-anchor block needs it as
  // its `changedProperties.has('lastRead')` trigger — but it is no
  // longer the pill's input.)
  const unread = new UnreadController();
  unread.ingestBackendData({ unread: unreadCounts, last_read: lastRead }, null);

  render(
    html`
      <meshcore-chat-page
        .hass=${hass}
        .config=${config}
        .conversations=${conversations}
        .unread=${unread}
        .selectedId=${selectedId}
        .narrow=${false}
      ></meshcore-chat-page>
    `,
    container,
  );

  const page = container.querySelector('meshcore-chat-page') as ChatPage;
  await page.updateComplete;
  return page;
}

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  containers.forEach((c) => c.remove());
  containers = [];
});

// ─── Tests ───────────────────────────────────────────────────────────────

// ─── chat-page drives the UnreadController ───────────────────────────────
//
// The read-progress machine lives in `UnreadController`.
// chat-page now owns only the DOM facts (scroll geometry,
// `_isLastMessageVisible`, the non-temp buffer tail) and feeds them
// into the controller's gates. These integration tests pin that
// wiring; the gate logic itself (the grace window, the dedup
// guard, the deferred post-switch timer, the divider projection,
// `maybeReanchorOnLateData`) is unit-tested in unread-controller.test.ts
// — see the commit body's test-to-test mapping.
describe('chat-page drives the UnreadController', () => {
  it('selecting a conversation calls beginConversation and does not request mark-read', async () => {
    const page = await mountChatPage({
      conversations: [makeChannel(0)],
      unreadCounts: { 'binary_sensor.meshcore_aa_ch_0_messages': 5 },
    });
    const beginSpy = vi.spyOn(page.unread, 'beginConversation');
    const markReadSpy = vi.fn();
    page.unread.onMarkReadRequested(markReadSpy);

    // Drive selection via the property — same code path the
    // conversation-list's `conversation-selected` handler hits
    // (`updated()` watches `selectedId` → `_onConversationSelected`).
    page.selectedId = '0';
    await page.updateComplete;

    expect(beginSpy).toHaveBeenCalledTimes(1);
    expect(beginSpy.mock.calls[0][0]).toBe(
      'binary_sensor.meshcore_aa_ch_0_messages',
    );
    // Opening a conversation must not advance the cursor.
    expect(markReadSpy).not.toHaveBeenCalled();
  });

  it('_onChatScroll near bottom feeds the gathered DOM facts into onScrollState', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    stubLastMessageVisible(page, true);
    expect(priv(page)._messageStore?.hasNewerMessages).toBe(false);
    const spy = vi.spyOn(page.unread, 'onScrollState');

    // Synthetic scroll event whose target reports a viewport sitting
    // at the bottom of the container — `_onChatScroll` reads scrollTop
    // / scrollHeight / clientHeight off `e.target`.
    const fakeContainer = {
      scrollTop: 1000,
      scrollHeight: 1000,
      clientHeight: 1000,
    } as unknown as HTMLElement;
    priv(page)._onChatScroll({ target: fakeContainer } as unknown as Event);

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        entityId: 'binary_sensor.meshcore_aa_ch_0_messages',
        lastMessageVisible: true,
        hasNewerMessages: false,
      }),
    );
  });

  it('_onChatScroll near bottom with hasNewerMessages=true does NOT call onScrollState', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (store) {
      (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages =
        true;
    }
    stubLastMessageVisible(page, true);
    const spy = vi.spyOn(page.unread, 'onScrollState');

    const fakeContainer = {
      scrollTop: 1000,
      scrollHeight: 1000,
      clientHeight: 1000,
    } as unknown as HTMLElement;
    priv(page)._onChatScroll({ target: fakeContainer } as unknown as Event);

    // `_onChatScroll`'s near-bottom branch routes to loadNewerMessages
    // when hasNewerMessages is true — the mark-read path is not taken.
    expect(spy).not.toHaveBeenCalled();
  });

  it('_checkAndMarkReadIfAtBottom resets the pill counter when the controller fires a mark-read', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    const resetSpy = vi.spyOn(store, 'resetNewMessagesCounter');
    vi.spyOn(page.unread, 'onScrollState').mockReturnValue(true);

    priv(page)._checkAndMarkReadIfAtBottom();

    expect(resetSpy).toHaveBeenCalledTimes(1);
  });

  it('_checkAndMarkReadIfAtBottom does NOT reset the pill counter when the controller suppresses the mark-read', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    const resetSpy = vi.spyOn(store, 'resetNewMessagesCounter');
    vi.spyOn(page.unread, 'onScrollState').mockReturnValue(false);

    priv(page)._checkAndMarkReadIfAtBottom();

    expect(resetSpy).not.toHaveBeenCalled();
  });

  it('re-checks mark-read when a realtime placeholder is replaced by its stored copy', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    clearScrollSettlingState(page);
    stubLastMessageVisible(page, true);
    const store = priv(page)._messageStore as unknown as {
      _messages: ChatMessage[];
    };
    const msg = (id: string, minute: number): ChatMessage => ({
      id,
      sender: 'Bot',
      text: `t${minute}`,
      timestamp: new Date(Date.UTC(2026, 0, 1, 10, minute)),
      isOutgoing: false,
      isSystem: false,
      raw: `Bot: t${minute}`,
      mentions: [],
    });

    // Buffer with the reply still drawn as a realtime placeholder.
    store._messages = [msg('m1', 0), msg('rt_r1', 5)];
    page.requestUpdate();
    await page.updateComplete;

    const spy = vi.spyOn(page.unread, 'onScrollState');

    // A re-render with nothing changed runs no check.
    page.requestUpdate();
    await page.updateComplete;
    expect(spy).not.toHaveBeenCalled();

    // The stored copy replaces the placeholder: same count, new tail.
    store._messages = [msg('m1', 0), msg('r1', 5)];
    page.requestUpdate();
    await page.updateComplete;

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        entityId: 'binary_sensor.meshcore_aa_ch_0_messages',
        lastMessageVisible: true,
        bufferTailId: 'r1',
      }),
    );
  });

  it('_jumpToBottom drains hasNewerMessages then routes through onPillJump', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');

    // Spy on loadNewerMessages — each call flips _hasNewerMessages
    // closer to false; after 2 calls report "caught up" so the loop
    // exits.
    let calls = 0;
    store.loadNewerMessages = vi.fn(async () => {
      calls++;
      if (calls >= 2) {
        (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages =
          false;
      }
    }) as typeof store.loadNewerMessages;
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages =
      true;

    const pillSpy = vi.spyOn(page.unread, 'onPillJump');

    await priv(page)._jumpToBottom();
    // Yield once for the rAF callback inside _jumpToBottom to run.
    await new Promise((r) => requestAnimationFrame(() => r(undefined)));
    await new Promise((r) => setTimeout(r, 10));

    expect(calls).toBeGreaterThanOrEqual(2);
    expect(store.hasNewerMessages).toBe(false);
    expect(pillSpy).toHaveBeenCalledTimes(1);
    expect(pillSpy.mock.calls[0][0]).toEqual(
      expect.objectContaining({
        entityId: 'binary_sensor.meshcore_aa_ch_0_messages',
      }),
    );
  });

  it('the late-arriving lastRead block delegates the re-anchor decision to the controller', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const entityId = priv(page)._currentEntityId!;
    // Post-initial-render conditions the re-anchor block expects:
    // resolved conversation, no pending scroll already queued.
    priv(page)._pendingScroll = null;
    priv(page)._conversationResolved = true;
    const reanchorSpy = vi
      .spyOn(page.unread, 'maybeReanchorOnLateData')
      .mockReturnValue(true);

    // lastRead arrives → updated()'s late-arriving block fires and
    // hands the decision to the controller.
    page.lastRead = { [entityId]: 'late-anchor' };
    await page.updateComplete;

    expect(reanchorSpy).toHaveBeenCalledWith(entityId);
  });

  it('the late-arriving lastRead block does NOT queue a scroll when the controller declines to re-anchor', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const entityId = priv(page)._currentEntityId!;
    priv(page)._pendingScroll = null;
    priv(page)._conversationResolved = true;
    vi.spyOn(page.unread, 'maybeReanchorOnLateData').mockReturnValue(false);

    page.lastRead = { [entityId]: 'late-anchor' };
    await page.updateComplete;

    expect(priv(page)._pendingScroll).toBeNull();
  });
});

// ─── chat-page — selection lifecycle ─────────────────────────────────────
//
// chat-page-owned selection-state behavior that survived the
// read-progress move unchanged (it never touched the moved read-progress fields). The
// entry-switch test is rewritten to assert the controller teardown
// (`endConversation`) rather than the deleted `_markReadFiredForEntity`
// flag; the never-auto-selects test is verbatim.
describe('chat-page — selection lifecycle', () => {
  it('entry switch tears down read-progress and auto-clears selectedId on the child', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    expect(priv(page)._conversationResolved).toBe(true);
    const endSpy = vi.spyOn(page.unread, 'endConversation');

    // Real-world repro: the parent panel writes
    // `this._pendingChatTarget = null` in `_selectDevice`, but
    // `_pendingChatTarget` is normally already null (conversation-
    // list clicks set `chat-page.selectedId` directly without
    // writing back to the parent). Lit's `.prop=` binding elides
    // null→null assignments, so the child's `selectedId` stays
    // stuck at the previous value unless the entry-id-changed
    // branch in `updated()` clears it explicitly. This test pins
    // that contract — only `config` is mutated here; if the child
    // doesn't self-clear, `selectedId` stays at '0' and
    // `_renderChatArea` falls into the "Conversation unavailable"
    // branch (a stale-selection regression observed in post-deploy
    // testing). The entry-switch branch now
    // also calls `this.unread.endConversation()` to tear down the
    // controller's read-progress state.
    page.config = makeConfig({ entry_id: 'other-entry' });
    await page.updateComplete;
    expect(endSpy).toHaveBeenCalledTimes(1);
    expect(page.selectedId).toBeNull();
    expect(priv(page)._currentEntityId).toBeNull();
    expect(priv(page)._conversationResolved).toBe(false);
  });

  it('on a phone, a conversation chosen from outside the list opens its messages', async () => {
    // A tapped notification and the Nodes page's Message action set
    // selectedId through the panel, not through a list tap; the phone
    // layout must still switch from the list to the conversation.
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.narrow = true;
    await page.updateComplete;
    expect(page.shadowRoot!.querySelector('.narrow-list-only')).not.toBeNull();

    page.selectedId = '0';
    await page.updateComplete;
    expect(page.shadowRoot!.querySelector('.narrow-full')).not.toBeNull();
    expect(page.shadowRoot!.querySelector('.narrow-list-only')).toBeNull();
  });

  it('chat-page never auto-selects: empty-state on initial mount, after entry switch, and after channels-updated re-fire', async () => {
    // The auto-select-first-
    // conversation branch was removed entirely. Every entry into
    // the chat tab lands on the empty-state placeholder. This test
    // pins all three code paths that historically fired auto-select:
    //   (1) initial mount with conversations populated,
    //   (2) entry switch (config.entry_id transitions),
    //   (3) parent re-firing `_loadDeviceData` after a subscribed
    //       `meshcore_channels_updated` event (config new ref, same
    //       entry_id, conversations new ref).
    // None of these fire `selectedId` any more.

    // Path 1: initial mount with conversations populated, no
    // selection. Before the removal this would auto-select '0'.
    const page = await mountChatPage({
      conversations: [makeChannel(0), makeChannel(1)],
    });
    expect(page.selectedId).toBeNull();
    expect(priv(page)._currentEntityId).toBeNull();

    // Manual selection still works.
    page.selectedId = '0';
    await page.updateComplete;
    expect(priv(page)._conversationResolved).toBe(true);

    // Path 2: entry switch.
    page.config = makeConfig({ entry_id: 'other-entry' });
    await page.updateComplete;
    expect(page.selectedId).toBeNull();

    // Path 3: subscribed event re-fires `_loadDeviceData` →
    // `_config` re-spreads with SAME entry_id; conversations
    // rebuilds. Without the auto-select branch, no automatic
    // selection happens regardless.
    page.config = makeConfig({ entry_id: 'other-entry' });
    page.conversations = [makeChannel(0), makeChannel(1)];
    await page.updateComplete;
    expect(page.selectedId).toBeNull();
    expect(priv(page)._currentEntityId).toBeNull();
  });
});

describe('indicator visibility', () => {
  function indicatorVisible(page: ChatPage): boolean {
    return !!page.shadowRoot?.querySelector('.new-messages-indicator');
  }

  it('hidden when newMessagesWhileAway=0 AND hasNewerMessages=false', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    expect(priv(page)._messageStore?.newMessagesWhileAway).toBe(0);
    expect(priv(page)._messageStore?.hasNewerMessages).toBe(false);
    expect(indicatorVisible(page)).toBe(false);
  });

  it('visible when newMessagesWhileAway > 0', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 4;
    clearScrollSettlingState(page);
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(true);
    const text = page.shadowRoot?.querySelector('.new-messages-indicator')?.textContent ?? '';
    expect(text).toContain('4');
    expect(text).toContain('new');
  });

  it('visible when hasNewerMessages=true (even with counter=0)', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = true;
    clearScrollSettlingState(page);
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(true);
  });

  // Regression: pre-fix, the pill flashed for a
  // split-second on anchor-open then disappeared because the
  // pill-visibility helper flipped false the moment the anchor-scroll
  // landed the divider at the viewport top. The corrected
  // `_hasContentBelowViewport` semantic stays true while the latest
  // message is below the viewport, regardless of where the divider
  // is. Stub-based test: drive the helper return value directly
  // (happy-dom doesn't reliably compute getBoundingClientRect for the
  // chat container's scroll math).
  it('visible when last bubble is below viewport (anchor-open with all unread in after-window)', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    // Stub the helper to return true (mimics: divider rendered AND
    // last bubble below viewport).
    (page as unknown as { _hasContentBelowViewport: () => boolean })._hasContentBelowViewport =
      () => true;
    clearScrollSettlingState(page);
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(true);
    const text =
      page.shadowRoot?.querySelector('.new-messages-indicator')?.textContent ?? '';
    expect(text).toContain('unread');
  });

  it('hidden when last bubble IS visible (user has reached conversation tail)', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    // Stub the helper to return false (mimics: divider rendered but
    // last bubble at or within viewport).
    (page as unknown as { _hasContentBelowViewport: () => boolean })._hasContentBelowViewport =
      () => false;
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(false);
  });

  // Label is "↓ latest" (not "↓ unread") when the
  // user has read everything currently known but is scrolled up. The
  // divider is preserved through the visit (anchor captured once,
  // by design), so after mark_read advances the cursor and the
  // user scrolls back up the divider is still rendered and the last
  // bubble is below the viewport — but nothing is actually unread.
  // Avoids the misleading "↓ unread" label in this state.
  it('label is "↓ latest" when cursor is at the conversation tail (read everything, scrolled up)', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    const entityId = priv(page)._currentEntityId!;
    expect(entityId).not.toBeNull();
    // Inject a single non-temp message and pin lastRead to its id —
    // mimics: cursor at conversation tail (latest visible), no
    // unloaded newer.
    (store as unknown as { _messages: ChatMessage[] })._messages = [
      {
        id: 'msg-tail-id',
        sender: 'someone',
        text: 'hello',
        timestamp: new Date(),
        isOutgoing: false,
        isSystem: false,
        raw: 'someone: hello',
        mentions: [],
      },
    ];
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    // Cursor at the buffer tail — seed the controller (the pill's
    // `cursorAtTail` query reads the controller, not the mirror).
    page.unread.ingestBackendData(
      { unread: {}, last_read: { [entityId]: 'msg-tail-id' } },
      null,
    );
    // Stub the unread-below-viewport check to true (user is scrolled
    // up; the divider is still rendered above the viewport, last
    // bubble below).
    (page as unknown as { _hasContentBelowViewport: () => boolean })._hasContentBelowViewport =
      () => true;
    clearScrollSettlingState(page);
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(true);
    const text =
      page.shadowRoot?.querySelector('.new-messages-indicator')?.textContent ?? '';
    expect(text).toContain('latest');
    expect(text).not.toContain('unread');
  });

  // No-unread-ever case: conversation has never had unread on this
  // visit (no divider rendered), but the user has scrolled up so the
  // latest message is off-screen. Pill should appear with label
  // "↓ latest" — a pure jump-to-current affordance. Earlier iterations
  // gated this on the divider element existing, which excluded this
  // case.
  it('label is "↓ latest" when no divider exists but the last bubble is below viewport', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    const entityId = priv(page)._currentEntityId!;
    (store as unknown as { _messages: ChatMessage[] })._messages = [
      {
        id: 'msg-only',
        sender: 'someone',
        text: 'hi',
        timestamp: new Date(),
        isOutgoing: false,
        isSystem: false,
        raw: 'someone: hi',
        mentions: [],
      },
    ];
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    // Cursor is at the buffer tail (conversation has been fully read
    // — possibly never had unread on this visit, so no divider was
    // rendered). Seed the controller — the pill's `cursorAtTail` query
    // reads the controller's `_lastRead`, not chat-page's mirror.
    page.unread.ingestBackendData(
      { unread: {}, last_read: { [entityId]: 'msg-only' } },
      null,
    );
    (page as unknown as { _hasContentBelowViewport: () => boolean })._hasContentBelowViewport =
      () => true;
    clearScrollSettlingState(page);
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(true);
    const text =
      page.shadowRoot?.querySelector('.new-messages-indicator')?.textContent ?? '';
    expect(text).toContain('latest');
  });

  // Suppress the pill during the conversation-
  // switch scroll-into-place window. Between buffer-populated and
  // the rAF-scheduled scroll executing, `scrollTop=0` makes the
  // last bubble appear below viewport — without this gate the pill
  // briefly flashes "↓ latest" or "↓ unread" for one or two frames
  // before the scroll lands. Two signals are checked: `_pendingScroll`
  // (a scroll mode is queued in `_onConversationSelected`) and
  // `_scrollInFlight` (`_executeScroll` is in the middle of its
  // rAF chain). Either means the viewport hasn't settled.
  it('hidden when _pendingScroll is set (queued scroll-to-bottom on conversation switch)', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    (store as unknown as { _messages: ChatMessage[] })._messages = [
      {
        id: 'msg-1',
        sender: 'someone',
        text: 'hi',
        timestamp: new Date(),
        isOutgoing: false,
        isSystem: false,
        raw: 'someone: hi',
        mentions: [],
      },
    ];
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    // Stub the visibility gate to true (last bubble below viewport,
    // pre-scroll state) — without the pendingScroll guard this would
    // make the pill render.
    (page as unknown as { _hasContentBelowViewport: () => boolean })._hasContentBelowViewport =
      () => true;
    // Pre-scroll: queued mode set, scroll not yet in flight.
    priv(page)._pendingScroll = 'bottom';
    priv(page)._scrollInFlight = false;
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(false);
  });

  it('hidden when _scrollInFlight is true (executor running, viewport not yet at target)', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    (store as unknown as { _messages: ChatMessage[] })._messages = [
      {
        id: 'msg-1',
        sender: 'someone',
        text: 'hi',
        timestamp: new Date(),
        isOutgoing: false,
        isSystem: false,
        raw: 'someone: hi',
        mentions: [],
      },
    ];
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    (page as unknown as { _hasContentBelowViewport: () => boolean })._hasContentBelowViewport =
      () => true;
    // Mid-scroll: pendingScroll cleared, scroll executor still running.
    priv(page)._pendingScroll = null;
    priv(page)._scrollInFlight = true;
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(false);
  });

  // Empty buffer guard: even if some other gate would suggest pill
  // visibility, an empty buffer has nothing to scroll TO, so the pill
  // must hide.
  it('hidden when buffer is empty even with last-bubble-not-visible', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    (store as unknown as { _messages: ChatMessage[] })._messages = [];
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    // Don't stub _hasContentBelowViewport — let it run normally with
    // an empty buffer; it should return false on its own.
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(false);
  });

  // Companion to the test above: when the cursor is NOT at the
  // conversation tail (lastRead < buffer's last id), label stays
  // "↓ unread".
  it('label is "↓ unread" when buffer has unread past the cursor', async () => {
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    const store = priv(page)._messageStore;
    if (!store) throw new Error('expected store');
    const entityId = priv(page)._currentEntityId!;
    (store as unknown as { _messages: ChatMessage[] })._messages = [
      {
        id: 'msg-older',
        sender: 'someone',
        text: 'older',
        timestamp: new Date(),
        isOutgoing: false,
        isSystem: false,
        raw: 'someone: older',
        mentions: [],
      },
      {
        id: 'msg-newer',
        sender: 'someone',
        text: 'newer',
        timestamp: new Date(),
        isOutgoing: false,
        isSystem: false,
        raw: 'someone: newer',
        mentions: [],
      },
    ];
    (store as unknown as { _hasNewerMessages: boolean })._hasNewerMessages = false;
    (store as unknown as { _newMessagesWhileAway: number })._newMessagesWhileAway = 0;
    // Cursor at older message → newer is unread. Seed the controller —
    // the pill's `cursorAtTail` query reads the controller's
    // `_lastRead`, not chat-page's mirror.
    page.unread.ingestBackendData(
      { unread: {}, last_read: { [entityId]: 'msg-older' } },
      null,
    );
    (page as unknown as { _hasContentBelowViewport: () => boolean })._hasContentBelowViewport =
      () => true;
    clearScrollSettlingState(page);
    page.requestUpdate();
    await page.updateComplete;
    expect(indicatorVisible(page)).toBe(true);
    const text =
      page.shadowRoot?.querySelector('.new-messages-indicator')?.textContent ?? '';
    expect(text).toContain('unread');
    expect(text).not.toContain('latest');
  });
});

// The original divider-projection tests that used to live here moved
// into unread-controller.test.ts §"dividerAfterGroupIdx" — they poked
// the now-deleted `_renderItemsWithDivider` + `_anchorIdAtSelection` /
// `_unreadCountAtSelection` privates, and the divider logic is now a
// pure projection on the controller. The send-then-switch
// fix is covered there too (the leading-outgoing-skip case).

// ─── Region scope — send threading + header chip ─────────────────────────

describe('sending to a contact whose pubkey prefix is all digits', () => {
  it('sends a direct message, not a channel message', async () => {
    const page = await mountChatPage({
      selectedId: '123456789012',
      conversations: [makeContact('123456789012')],
    });
    const p = priv(page);
    vi.mocked(api.sendDirectMessage).mockClear();
    vi.mocked(api.sendChannelMessage).mockClear();
    p._inputText = 'hello';
    p._conversationResolved = true;
    await p._sendMessage();
    expect(api.sendDirectMessage).toHaveBeenCalledTimes(1);
    expect(vi.mocked(api.sendDirectMessage).mock.calls[0].slice(1, 3)).toEqual(['123456789012', 'hello']);
    expect(api.sendChannelMessage).not.toHaveBeenCalled();
    expect(p._messageStore!.messages.some(m => m.deliveryStatus?.status === 'failed')).toBe(false);
  });
});

describe('explicit send rejection recovery', () => {
  it('marks only the rejected call failed and restores its text', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    const first = p._messageStore!.addOptimisticMessage('TestNode', 'same text');
    vi.mocked(api.sendChannelMessage).mockRejectedValueOnce(new Error('rejected'));
    p._inputText = 'same text';
    p._conversationResolved = true;
    await p._sendMessage();
    const messages = p._messageStore!.messages;
    expect(messages).toHaveLength(2);
    expect(messages.find(m => m.id === first)?.deliveryStatus?.status).not.toBe('failed');
    expect(messages.filter(m => m.deliveryStatus?.status === 'failed')).toHaveLength(1);
    expect(p._inputText).toBe('same text');
  });

  it('preserves later edits and queues different rejected drafts', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    let reject!: (error: Error) => void;
    vi.mocked(api.sendChannelMessage).mockImplementationOnce(() => new Promise((_resolve, fail) => { reject = fail; }));
    p._inputText = 'first rejected draft';p._conversationResolved = true;
    const pending = p._sendMessage();
    p._inputText = 'newer edit';
    reject(new Error('rejected'));
    await pending;
    expect(p._inputText).toBe('newer edit');
    vi.mocked(api.sendChannelMessage).mockRejectedValueOnce(new Error('rejected again'));
    p._inputText = 'second rejected draft';
    await p._sendMessage();
    expect(p._inputText).toBe('first rejected draft');
    p._inputText = '';
    p._onConversationSelected();
    expect(p._inputText).toBe('second rejected draft');
  });

  it('does not restore an old radio draft into the new radio', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    let reject!: (error: Error) => void;
    vi.mocked(api.sendChannelMessage).mockImplementationOnce(() => new Promise((_resolve, fail) => { reject = fail; }));
    p._inputText = 'radio A draft';p._conversationResolved = true;
    const pending = p._sendMessage();
    page.config = makeConfig({ entry_id: 'radio-b' });
    await page.updateComplete;
    p._inputText = 'radio B edit';
    reject(new Error('rejected'));
    await pending;
    expect(p._inputText).toBe('radio B edit');
    page.config = makeConfig();
    await page.updateComplete;
    p._inputText = '';page.selectedId = '0';
    await page.updateComplete;
    expect(p._inputText).toBe('radio A draft');
  });

  it('puts the parent reason on the failed bubble and keeps the typed text', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    vi.mocked(api.sendChannelMessage).mockRejectedValueOnce(
      new ServiceCallError('Failed to send channel message', {
        serviceMessage: refusal.message,
        translationKey: refusal.translation_key,
        translationPlaceholders: refusal.translation_placeholders,
      }),
    );
    p._inputText = 'refused text';
    p._conversationResolved = true;
    await p._sendMessage();
    const failed = p._messageStore!.messages.filter(m => m.deliveryStatus?.status === 'failed');
    expect(failed).toHaveLength(1);
    expect(failed[0].failureReason).toBe('Not sent: too much recent traffic. Try again in about 119 seconds.');
    expect(p._inputText).toBe('refused text');
  });

  it('keeps the text of a panel-side JavaScript error out of the bubble and logs it to the console', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.mocked(api.sendChannelMessage).mockRejectedValueOnce(new TypeError('x is undefined'));
    p._inputText = 'broken send';
    p._conversationResolved = true;
    await p._sendMessage();
    const failed = p._messageStore!.messages.filter(m => m.deliveryStatus?.status === 'failed');
    expect(failed[0].failureReason).toBe('Not sent.');
    expect(spy.mock.calls.some(call => call.some(arg => arg instanceof TypeError && arg.message === 'x is undefined'))).toBe(true);
    spy.mockRestore();
  });

  it('says only "Not sent." when the send fails with no message', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    vi.mocked(api.sendChannelMessage).mockRejectedValueOnce(undefined);
    p._inputText = 'silent failure';
    p._conversationResolved = true;
    await p._sendMessage();
    const failed = p._messageStore!.messages.filter(m => m.deliveryStatus?.status === 'failed');
    expect(failed[0].failureReason).toBe('Not sent.');
    expect(p._inputText).toBe('silent failure');
  });

  it('does not infer failure from a normal service return', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);p._inputText = 'offline may return normally';p._conversationResolved = true;
    vi.mocked(api.sendChannelMessage).mockResolvedValueOnce(undefined);
    await p._sendMessage();
    expect(p._messageStore!.messages.some(m => m.deliveryStatus?.status === 'failed')).toBe(false);
    expect(p._inputText).toBe('');
  });
});

// A contact's message entity is created by the parent only when the first
// message to or from that contact arrives after Home Assistant starts. A
// conversation opened before that has no entity, and must pick it up when it
// appears instead of staying blind until it is reopened.
describe('contact conversation whose message entity appears later', () => {
  const entityId = 'binary_sensor.meshcore_aa_b2c3d4_messages';

  it('resolves the entity when it appears and starts live updates for it', async () => {
    relayCalls.length = 0;
    const resolver = await import('../src/chat/entity-resolver');
    vi.mocked(resolver.discoverContactEntity).mockReturnValue(null);
    try {
      const contact = { pubkey_prefix: 'b2c3d4e5f6a7', name: 'Contact' } as unknown as Channel;
      const page = await mountChatPage({ selectedId: 'b2c3d4e5f6a7', conversations: [contact] });
      const p = priv(page);
      expect(p._currentEntityId).toBeNull();
      expect(relayCalls.some((c) => c.msg.entity_id === entityId)).toBe(false);

      vi.mocked(resolver.discoverContactEntity).mockReturnValue(entityId);
      page.hass = { ...page.hass, states: { ...page.hass?.states } } as unknown as HomeAssistant;
      await page.updateComplete;
      await new Promise((r) => setTimeout(r, 0));

      expect(p._currentEntityId).toBe(entityId);
      expect(relayCalls.some((c) => c.msg.entity_id === entityId)).toBe(true);
    } finally {
      vi.mocked(resolver.discoverContactEntity).mockImplementation(
        (_hass: unknown, _config: unknown, prefix: string) =>
          `binary_sensor.meshcore_aa_${prefix.substring(0, 6)}_messages`,
      );
    }
  });

  it('keeps looking while the entity is missing and does not re-resolve once it is found', async () => {
    const resolver = await import('../src/chat/entity-resolver');
    const discover = vi.mocked(resolver.discoverContactEntity);
    discover.mockReturnValue(null);
    try {
      const contact = { pubkey_prefix: 'b2c3d4e5f6a7', name: 'Contact' } as unknown as Channel;
      const page = await mountChatPage({ selectedId: 'b2c3d4e5f6a7', conversations: [contact] });
      page.hass = { ...page.hass } as unknown as HomeAssistant;
      await page.updateComplete;
      expect(priv(page)._currentEntityId).toBeNull();

      discover.mockReturnValue(entityId);
      page.hass = { ...page.hass } as unknown as HomeAssistant;
      await page.updateComplete;
      expect(priv(page)._currentEntityId).toBe(entityId);

      const callsAfterFound = discover.mock.calls.length;
      page.hass = { ...page.hass } as unknown as HomeAssistant;
      await page.updateComplete;
      expect(discover.mock.calls.length).toBe(callsAfterFound);
    } finally {
      discover.mockImplementation(
        (_hass: unknown, _config: unknown, prefix: string) =>
          `binary_sensor.meshcore_aa_${prefix.substring(0, 6)}_messages`,
      );
    }
  });
});

// ─── Failed-send notices relayed from the parent ─────────────────────────
describe('relayed send-failed notice', () => {
  const sendFailed = (data: Record<string, unknown>) => ({
    event_type: 'meshcore_message_send_failed',
    data: { timestamp: 1, ...data },
  });
  const activeRelays = () => relayCalls.filter((c) => c.unsubscribed === 0);

  beforeEach(() => {
    relayCalls.length = 0;
  });

  /** Start a send that stays open until `finish` is called. */
  function openSend(p: PrivateChatPage, text: string, kind: 'channel' | 'direct' = 'channel') {
    let finish: () => void = () => {};
    const open = new Promise<void>((resolve) => { finish = resolve; });
    const mocked = kind === 'channel' ? api.sendChannelMessage : api.sendDirectMessage;
    vi.mocked(mocked).mockReturnValueOnce(open as never);
    p._inputText = text;
    p._conversationResolved = true;
    const done = p._sendMessage();
    return { finish, done };
  }

  it('subscribes once through the relay command, for any user', async () => {
    await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const calls = relayCalls.filter((c) => c.msg.events && (c.msg.events as string[]).includes('meshcore_message_send_failed'));
    expect(calls).toHaveLength(1);
    expect(calls[0].msg.type).toBe('meshcore_chat/subscribe_events');
    expect(calls[0].msg.events).toEqual(['meshcore_message_send_failed']);
  });

  it('marks the waiting send failed with the warning for an unexpected error and restores the text', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { finish, done } = openSend(p, 'maybe sent');
    const relay = relayCalls.find((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'))!;
    relay.cb(sendFailed({ reason: 'send_failed', message_type: 'channel', channel_idx: 0, detail: 'boom' }));
    finish();
    await done;
    expect(spy.mock.calls.some((call) => call.includes('boom'))).toBe(true);
    spy.mockRestore();
    const failed = p._messageStore!.messages.filter((m) => m.deliveryStatus?.status === 'failed');
    expect(failed).toHaveLength(1);
    expect(failed[0].failureReason).toBe('May not have been sent. Check before sending again.');
    expect(failed[0].failureReason).not.toContain('boom');
    expect(p._inputText).toBe('maybe sent');
  });

  it('matches a direct message by the exact quoted key prefix only', async () => {
    const page = await mountChatPage({ selectedId: 'ab12cd34ef56', conversations: [] });
    const p = priv(page);
    const { finish, done } = openSend(p, 'hello', 'direct');
    const relay = relayCalls.find((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'))!;
    relay.cb(sendFailed({ reason: 'contact_not_found', message_type: 'direct', target: "public key 'ab12cd'" }));
    expect(p._messageStore!.messages.some((m) => m.deliveryStatus?.status === 'failed')).toBe(false);
    relay.cb(sendFailed({ reason: 'contact_not_found', message_type: 'direct', target: "public key 'ab12cd34ef56'" }));
    finish();
    await done;
    const failed = p._messageStore!.messages.filter((m) => m.deliveryStatus?.status === 'failed');
    expect(failed[0].failureReason).toBe('Not sent: this contact is not in the contact list.');
    expect(p._inputText).toBe('hello');
  });

  it('ignores a notice for another entry, another channel or another kind', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    const { finish, done } = openSend(p, 'stays sent');
    const relay = relayCalls.find((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'))!;
    relay.cb(sendFailed({ reason: 'not_connected', message_type: 'channel', channel_idx: 0, entry_id: 'other-entry' }));
    relay.cb(sendFailed({ reason: 'not_connected', message_type: 'channel', channel_idx: 3 }));
    relay.cb(sendFailed({ reason: 'not_connected', message_type: 'direct', target: "public key '0'" }));
    finish();
    await done;
    expect(p._messageStore!.messages.some((m) => m.deliveryStatus?.status === 'failed')).toBe(false);
    expect(p._inputText).toBe('');
  });

  it('leaves a refused send to the service error, which has the exact reason', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    let fail: (e: unknown) => void = () => {};
    vi.mocked(api.sendChannelMessage).mockReturnValueOnce(
      new Promise<void>((_resolve, reject) => { fail = reject; }) as never,
    );
    p._inputText = 'too chatty';
    p._conversationResolved = true;
    const done = p._sendMessage();
    const relay = relayCalls.find((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'))!;
    relay.cb(sendFailed({ reason: 'traffic_policy', message_type: 'channel', channel_idx: 0, detail: 'x' }));
    fail(new ServiceCallError('Failed', {
      serviceMessage: refusal.message,
      translationKey: refusal.translation_key,
      translationPlaceholders: refusal.translation_placeholders,
    }));
    await done;
    const failed = p._messageStore!.messages.filter((m) => m.deliveryStatus?.status === 'failed');
    expect(failed).toHaveLength(1);
    expect(failed[0].failureReason).toBe('Not sent: too much recent traffic. Try again in about 119 seconds.');
    expect(p._inputText).toBe('too chatty');
  });

  it('applies a notice that arrived just before the send was registered', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page);
    const relay = relayCalls.find((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'))!;
    relay.cb(sendFailed({ reason: 'not_connected', message_type: 'channel', channel_idx: 0 }));
    p._inputText = 'early notice';
    p._conversationResolved = true;
    vi.mocked(api.sendChannelMessage).mockResolvedValueOnce(undefined);
    await p._sendMessage();
    const failed = p._messageStore!.messages.filter((m) => m.deliveryStatus?.status === 'failed');
    expect(failed[0].failureReason).toBe('Not sent: the radio is not connected.');
  });

  it('keeps the buffer small and drops old notices', async () => {
    const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
    const p = priv(page) as unknown as { _failureBuffer: unknown[] };
    const relay = relayCalls.find((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'))!;
    for (let i = 0; i < 60; i++) {
      relay.cb(sendFailed({ reason: 'not_connected', message_type: 'channel', channel_idx: 9 }));
    }
    expect(p._failureBuffer.length).toBeLessThanOrEqual(20);
    vi.useFakeTimers();
    try {
      vi.setSystemTime(Date.now() + 20_000);
      relay.cb(sendFailed({ reason: 'not_connected', message_type: 'channel', channel_idx: 9 }));
      expect(p._failureBuffer).toHaveLength(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it('unsubscribes when the panel disconnects, even before the subscribe resolves', async () => {
    const hass = makeMockHass();
    const el = document.createElement('meshcore-chat-page') as ChatPage;
    el.hass = hass;
    el.config = makeConfig();
    el.conversations = [makeChannel(0)];
    el.unread = new UnreadController();
    document.body.appendChild(el);
    el.remove();
    await new Promise((r) => setTimeout(r, 0));
    const mine = relayCalls.filter((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'));
    expect(mine).toHaveLength(1);
    expect(mine[0].unsubscribed).toBe(1);
  });

  it('makes no subscription when a pending update runs on an element that is not on the page', () => {
    const el = document.createElement('meshcore-chat-page') as ChatPage;
    el.hass = makeMockHass();
    el.config = makeConfig();
    // Lit can still run `updated` after the element was removed.
    (el as unknown as { updated(changed: Map<string, unknown>): void }).updated(
      new Map<string, unknown>([['hass', undefined]]),
    );
    const mine = relayCalls.filter((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'));
    expect(mine).toHaveLength(0);
  });

  it('holds exactly one subscription after the element is reconnected', async () => {
    const el = document.createElement('meshcore-chat-page') as ChatPage;
    el.hass = makeMockHass();
    el.config = makeConfig();
    el.conversations = [makeChannel(0)];
    el.unread = new UnreadController();
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 0));
    el.remove();
    document.body.appendChild(el);
    await new Promise((r) => setTimeout(r, 0));
    const mine = relayCalls.filter((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'));
    expect(mine.filter((c) => c.unsubscribed === 0)).toHaveLength(1);
    el.remove();
    await new Promise((r) => setTimeout(r, 0));
    expect(activeRelays().filter((c) => (c.msg.events as string[])?.includes('meshcore_message_send_failed'))).toHaveLength(0);
  });
});
//
// A channel's persisted region scope (Channel.scope, served by
// ws_get_channels) must ride along on every send as
// `meshcore.send_channel_message`'s `scope` argument, and surface in
// the thread header as an always-visible chip while the scoped
// channel is active.
describe('region scope', () => {
  function scopedChannel(idx: number, scope?: string): Channel {
    return {
      channel_idx: idx,
      name: `Ch${idx}`,
      settings: {},
      ...(scope ? { scope } : {}),
    } as unknown as Channel;
  }

  async function sendFrom(page: ChatPage): Promise<void> {
    const p = page as unknown as {
      _conversationResolved: boolean;
      _inputText: string;
      _sendMessage(): Promise<void>;
    };
    p._conversationResolved = true;
    p._inputText = 'hello mesh';
    await p._sendMessage();
  }

  it('threads the active channel persisted scope into sendChannelMessage', async () => {
    const page = await mountChatPage({
      selectedId: '0',
      conversations: [scopedChannel(0, 'waw')],
    });
    await sendFrom(page);
    expect(vi.mocked(api.sendChannelMessage)).toHaveBeenCalledWith(
      expect.anything(), 0, 'hello mesh', 'test-entry', 'waw',
    );
  });

  it('sends without a scope when the channel has none', async () => {
    const page = await mountChatPage({
      selectedId: '0',
      conversations: [scopedChannel(0)],
    });
    await sendFrom(page);
    expect(vi.mocked(api.sendChannelMessage)).toHaveBeenCalledWith(
      expect.anything(), 0, 'hello mesh', 'test-entry', undefined,
    );
  });

  it('renders the header scope chip and opens Manage → Channels on click', async () => {
    const page = await mountChatPage({
      selectedId: '0',
      conversations: [scopedChannel(0, 'pl-mz')],
    });
    const chip = page.shadowRoot!.querySelector('.scope-chip') as HTMLButtonElement;
    expect(chip).not.toBeNull();
    expect(chip.textContent).toContain('pl-mz');

    chip.click();
    await page.updateComplete;
    const p = page as unknown as {
      _manageOpen: boolean;
      _manageInitialTab: string;
    };
    expect(p._manageOpen).toBe(true);
    expect(p._manageInitialTab).toBe('channels');
  });

  it('omits the chip when the active channel has no scope', async () => {
    const page = await mountChatPage({
      selectedId: '0',
      conversations: [scopedChannel(0)],
    });
    expect(page.shadowRoot!.querySelector('.scope-chip')).toBeNull();
  });
});

describe('this browser\'s message line settings', () => {
  afterEach(() => { window.localStorage.clear(); });

  it('passes Message time and Show hop count to every bubble, and follows a change', async () => {
    window.localStorage.clear();
    const page = await mountChatPage({ conversations: [makeChannel(0)] });
    page.selectedId = '0';
    await page.updateComplete;
    clearScrollSettlingState(page);
    const store = priv(page)._messageStore as unknown as { _messages: ChatMessage[] };
    store._messages = [{
      id: 'm1',
      sender: 'Bot',
      text: 'hi',
      timestamp: new Date(Date.now() - 2 * 3600 * 1000),
      isOutgoing: false,
      isSystem: false,
      raw: 'Bot: hi',
      mentions: [],
      rxLogData: [{ hop_count: 4 }],
    }];
    page.requestUpdate();
    await page.updateComplete;

    type Bubble = HTMLElement & { timestampFormat: string; showHops: boolean; updateComplete: Promise<unknown> };
    const bubble = () => page.shadowRoot!.querySelector('meshcore-message-bubble') as Bubble;
    expect(bubble().timestampFormat).toBe('relative');
    expect(bubble().showHops).toBe(false);

    writeMessageTime('clock');
    writeShowHops(true);
    await page.updateComplete;
    expect(bubble().timestampFormat).toBe('clock');
    expect(bubble().showHops).toBe(true);
    await bubble().updateComplete;
    expect(bubble().shadowRoot!.querySelector('.hop-count')?.textContent).toBe('4 hops');
  });
});

describe('ChatPage UTF-8 byte counter and limit indicators', () => {
  it('uses 158-byte limit (160 minus 2-byte retry overhead) for direct contacts and updates on input', async () => {
    const page = await mountChatPage({
      selectedId: 'aabbcc112233',
      conversations: [makeContact('aabbcc112233', 'Test Node')],
    });
    page.config = { ...page.config, node_name: 'MyNode' } as ChatPage['config'];
    await page.updateComplete;

    const counter = page.shadowRoot!.querySelector('.char-counter');
    const textarea = page.shadowRoot!.querySelector('textarea')!;
    const inputArea = page.shadowRoot!.querySelector('.input-area')!;

    expect(counter?.textContent?.trim()).toBe('0/158');
    expect(inputArea.classList.contains('input-warn')).toBe(false);
    expect(inputArea.classList.contains('input-over')).toBe(false);

    textarea.value = 'Hello';
    textarea.dispatchEvent(new Event('input'));
    await page.updateComplete;

    expect(counter?.textContent?.trim()).toBe('5/158');
  });

  it('deducts "${node_name}: " UTF-8 bytes from 160 on channels', async () => {
    // "Home-Assistant: " is 16 UTF-8 bytes -> maxBytes = 160 - 16 = 144
    const page = await mountChatPage({
      selectedId: '0',
      conversations: [makeChannel(0)],
    });
    page.config = { ...page.config, node_name: 'Home-Assistant' } as ChatPage['config'];
    await page.updateComplete;

    const counter = page.shadowRoot!.querySelector('.char-counter');
    expect(counter?.textContent?.trim()).toBe('0/144');
  });

  it('counts multi-byte UTF-8 characters (emojis) by byte length rather than string length', async () => {
    const page = await mountChatPage({
      selectedId: 'aabbcc112233',
      conversations: [makeContact('aabbcc112233', 'Test Node')],
    });
    priv(page)._inputText = '🚀'; // 4 bytes in UTF-8, length 2 in UTF-16
    await page.updateComplete;

    const counter = page.shadowRoot!.querySelector('.char-counter');
    expect(counter?.textContent?.trim()).toBe('4/158');
  });

  it('applies input-warn within 15 bytes of maxBytes and input-over when exceeding maxBytes', async () => {
    // Channel with "Node: " (6 bytes) -> maxBytes = 160 - 6 = 154, warn threshold = 139
    const page = await mountChatPage({
      selectedId: '0',
      conversations: [makeChannel(0)],
    });
    page.config = { ...page.config, node_name: 'Node' } as ChatPage['config'];
    await page.updateComplete;

    const textarea = page.shadowRoot!.querySelector('textarea')!;
    const inputArea = page.shadowRoot!.querySelector('.input-area')!;
    const counter = page.shadowRoot!.querySelector('.char-counter')!;

    // 138 bytes: 1 byte below warn threshold (154 - 15 = 139)
    textarea.value = 'a'.repeat(138);
    textarea.dispatchEvent(new Event('input'));
    await page.updateComplete;

    expect(counter.textContent?.trim()).toBe('138/154');
    expect(inputArea.classList.contains('input-warn')).toBe(false);
    expect(inputArea.classList.contains('input-over')).toBe(false);

    // 139 bytes: exact warn threshold
    textarea.value = 'a'.repeat(139);
    textarea.dispatchEvent(new Event('input'));
    await page.updateComplete;

    expect(counter.textContent?.trim()).toBe('139/154');
    expect(inputArea.classList.contains('input-warn')).toBe(true);
    expect(inputArea.classList.contains('input-over')).toBe(false);

    // 154 bytes: exact limit (still warn, not over)
    textarea.value = 'a'.repeat(154);
    textarea.dispatchEvent(new Event('input'));
    await page.updateComplete;

    expect(counter.textContent?.trim()).toBe('154/154');
    expect(inputArea.classList.contains('input-warn')).toBe(true);
    expect(inputArea.classList.contains('input-over')).toBe(false);

    // 155 bytes: 1 byte over limit -> switches from input-warn to input-over
    textarea.value = 'a'.repeat(155);
    textarea.dispatchEvent(new Event('input'));
    await page.updateComplete;

    expect(counter.textContent?.trim()).toBe('155/154');
    expect(inputArea.classList.contains('input-warn')).toBe(false);
    expect(inputArea.classList.contains('input-over')).toBe(true);
  });
});


describe('ChatPage textarea Enter key behavior', () => {
  it('sends on Enter on desktop, but not on Shift+Enter or IME composition', async () => {
    const page = await mountChatPage({
      selectedId: '0',
      conversations: [makeChannel(0)],
    });

    const sendSpy = vi.spyOn(priv(page), '_sendMessage').mockImplementation(async () => {});
    const textarea = page.shadowRoot!.querySelector('textarea')!;

    // Shift+Enter -> newline (does not send)
    textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, cancelable: true }));
    expect(sendSpy).not.toHaveBeenCalled();

    // IME composing Enter -> does not send
    textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, cancelable: true }));
    expect(sendSpy).not.toHaveBeenCalled();

    // Safari's Enter that confirms an IME word: isComposing false, keyCode 229 -> does not send
    textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 229, cancelable: true }));
    expect(sendSpy).not.toHaveBeenCalled();

    // Plain Enter on desktop -> sends
    const enterEvent = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
    textarea.dispatchEvent(enterEvent);
    expect(enterEvent.defaultPrevented).toBe(true);
    expect(sendSpy).toHaveBeenCalledTimes(1);
  });

  it('allows Enter for newlines on mobile (pointer: coarse) and sends on Ctrl/Cmd+Enter', async () => {
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(pointer: coarse)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      const page = await mountChatPage({
        selectedId: '0',
        conversations: [makeChannel(0)],
      });
      const sendSpy = vi.spyOn(priv(page), '_sendMessage').mockImplementation(async () => {});
      const textarea = page.shadowRoot!.querySelector('textarea')!;

      // Plain Enter on mobile -> does not preventDefault or send (inserts newline)
      const mobileEnter = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
      textarea.dispatchEvent(mobileEnter);
      expect(mobileEnter.defaultPrevented).toBe(false);
      expect(sendSpy).not.toHaveBeenCalled();

      // Ctrl+Enter on mobile -> sends
      const ctrlEnter = new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, cancelable: true });
      textarea.dispatchEvent(ctrlEnter);
      expect(ctrlEnter.defaultPrevented).toBe(true);
      expect(sendSpy).toHaveBeenCalledTimes(1);

      // Cmd+Enter on mobile -> sends
      textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', metaKey: true, cancelable: true }));
      expect(sendSpy).toHaveBeenCalledTimes(2);

      // Shift+Enter on mobile -> new line, no send
      const shiftEnter = new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, cancelable: true });
      textarea.dispatchEvent(shiftEnter);
      expect(shiftEnter.defaultPrevented).toBe(false);
      expect(sendSpy).toHaveBeenCalledTimes(2);
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });

  it('keeps Enter to send on a touch-screen laptop whose main pointer is fine', async () => {
    // A touch-screen laptop: touch points, but a mouse or trackpad as the
    // main pointer. Both are set, since the test DOM ties them together.
    const origTouch = Object.getOwnPropertyDescriptor(navigator, 'maxTouchPoints');
    Object.defineProperty(navigator, 'maxTouchPoints', { value: 10, configurable: true });
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(pointer: fine)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    try {
      const page = await mountChatPage({
        selectedId: '0',
        conversations: [makeChannel(0)],
      });
      const sendSpy = vi.spyOn(priv(page), '_sendMessage').mockImplementation(async () => {});
      const textarea = page.shadowRoot!.querySelector('textarea')!;

      const enter = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
      textarea.dispatchEvent(enter);
      expect(enter.defaultPrevented).toBe(true);
      expect(sendSpy).toHaveBeenCalledTimes(1);
      expect(textarea.getAttribute('aria-label')).toContain('Press Enter to send');
    } finally {
      window.matchMedia = origMatchMedia;
      if (origTouch) Object.defineProperty(navigator, 'maxTouchPoints', origTouch);
      else delete (navigator as unknown as Record<string, unknown>).maxTouchPoints;
    }
  });

  it('tells screen readers how to send on a touch-first device', async () => {
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(pointer: coarse)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    try {
      const page = await mountChatPage({
        selectedId: '0',
        conversations: [makeChannel(0)],
      });
      const label = page.shadowRoot!.querySelector('textarea')!.getAttribute('aria-label')!;
      expect(label).toContain('send button or Ctrl+Enter');
      expect(label).not.toContain('Press Enter to send');
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });

  describe('message box height', () => {
    // happy-dom does no layout: model a textarea's content height as
    // 26px of padding plus 20px per line, plus 7px for the counter row
    // when `wrapped`, with `wrapLines` extra lines standing in for text
    // re-wrapped at a narrower width. At height `auto` the box is one
    // line (46px); there is no border.
    let wrapLines = 0;
    // A browser can report one line's scrollHeight 1px over its
    // clientHeight when the line height is fractional.
    let roundingExtra = 0;
    let observerCallbacks: Array<(entries: Array<{ contentRect: { width: number } }>) => void> = [];
    const proto = HTMLTextAreaElement.prototype;
    const boxHeight = (ta: HTMLTextAreaElement) =>
      ta.style.height && ta.style.height !== 'auto' ? parseFloat(ta.style.height) : 46;

    beforeEach(() => {
      wrapLines = 0;
      roundingExtra = 0;
      observerCallbacks = [];
      Object.defineProperty(proto, 'scrollHeight', {
        configurable: true,
        get(this: HTMLTextAreaElement) {
          const counterRow = this.classList.contains('wrapped') ? 7 : 0;
          return 26 + 20 * (this.value.split('\n').length + wrapLines) + counterRow + roundingExtra;
        },
      });
      Object.defineProperty(proto, 'clientHeight', {
        configurable: true,
        get(this: HTMLTextAreaElement) { return boxHeight(this); },
      });
      Object.defineProperty(proto, 'offsetHeight', {
        configurable: true,
        get(this: HTMLTextAreaElement) { return boxHeight(this); },
      });
      vi.stubGlobal('ResizeObserver', class {
        constructor(cb: (entries: Array<{ contentRect: { width: number } }>) => void) { observerCallbacks.push(cb); }
        observe() {}
        disconnect() {}
      });
      vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => { cb(0); return 0; });
    });
    afterEach(() => {
      // happy-dom defines these on Element.prototype or HTMLElement.prototype,
      // not on HTMLTextAreaElement.prototype, so removing the overrides
      // restores them.
      for (const key of ['scrollHeight', 'clientHeight', 'offsetHeight']) {
        delete (proto as unknown as Record<string, unknown>)[key];
      }
      vi.unstubAllGlobals();
    });

    it('starts at one line, follows the text, its width, and a send', async () => {
      const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
      const p = priv(page);
      const ta = page.shadowRoot!.querySelector('textarea')!;
      expect(ta.getAttribute('rows')).toBe('1');
      expect(ta.style.height).toBe('46px');
      expect(ta.classList.contains('wrapped')).toBe(false);
      // One line fits beside the counter, also when the browser rounds
      // its height 1px over.
      roundingExtra = 1;
      p._inputText = 'one';
      await page.updateComplete;
      expect(ta.classList.contains('wrapped')).toBe(false);
      roundingExtra = 0;
      p._inputText = 'one ';
      await page.updateComplete;
      expect(ta.style.height).toBe('46px');
      expect(ta.classList.contains('wrapped')).toBe(false);
      // Three lines: full width, the counter on its own row below.
      p._inputText = 'one\ntwo\nthree';
      await page.updateComplete;
      expect(ta.classList.contains('wrapped')).toBe(true);
      expect(ta.style.height).toBe('93px');
      // The box gets narrower (phone turned, sidebar opened): one more
      // wrapped line, refitted without typing.
      expect(observerCallbacks.length).toBeGreaterThan(0);
      wrapLines = 1;
      observerCallbacks.forEach((cb) => cb([{ contentRect: { width: 200 } }]));
      expect(ta.style.height).toBe('113px');
      wrapLines = 0;
      // Cleared after a successful send: back to one line, counter beside it.
      p._conversationResolved = true;
      await p._sendMessage();
      await page.updateComplete;
      expect(p._inputText).toBe('');
      expect(ta.style.height).toBe('46px');
      expect(ta.classList.contains('wrapped')).toBe(false);
    });

    it('fits a newly drawn box to text typed before it was drawn', async () => {
      const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
      const p = priv(page) as unknown as { _inputText: string; _narrowShowMessages: boolean };
      p._inputText = 'one\ntwo';
      await page.updateComplete;
      // Switch to the narrow layout showing the messages: a new box is
      // drawn with the same text and no typing.
      page.narrow = true;
      p._narrowShowMessages = true;
      await page.updateComplete;
      const ta = page.shadowRoot!.querySelector('textarea')!;
      expect(ta.value).toBe('one\ntwo');
      expect(ta.classList.contains('wrapped')).toBe(true);
      expect(ta.style.height).toBe('73px');
    });
  });

  it('drops the home-indicator space under the message box while the keyboard is up', async () => {
    let onResize: (() => void) | null = null;
    const vv = {
      height: window.innerHeight,
      addEventListener: vi.fn((_t: string, h: () => void) => { onResize = h; }),
      removeEventListener: vi.fn(),
    };
    vi.stubGlobal('visualViewport', vv);
    try {
      const page = await mountChatPage({ selectedId: '0', conversations: [makeChannel(0)] });
      const area = () => page.shadowRoot!.querySelector('.input-area')!;
      expect(area().classList.contains('keyboard-open')).toBe(false);
      // The keyboard opens: the visible area shrinks well below the page.
      vv.height = window.innerHeight - 300;
      onResize!();
      await page.updateComplete;
      expect(area().classList.contains('keyboard-open')).toBe(true);
      // It closes again.
      vv.height = window.innerHeight;
      onResize!();
      await page.updateComplete;
      expect(area().classList.contains('keyboard-open')).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('updates the spoken label when the main pointer changes while open', async () => {
    const origMatchMedia = window.matchMedia;
    const pointerHandlers: Array<(e: { matches: boolean }) => void> = [];
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(pointer: coarse)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn((_type: string, h: (e: { matches: boolean }) => void) => {
        if (query === '(pointer: coarse)') pointerHandlers.push(h);
      }),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    try {
      const page = await mountChatPage({
        selectedId: '0',
        conversations: [makeChannel(0)],
      });
      const textarea = () => page.shadowRoot!.querySelector('textarea')!;
      expect(textarea().getAttribute('aria-label')).toContain('send button or Ctrl+Enter');
      // A keyboard and trackpad are attached: the main pointer becomes fine.
      expect(pointerHandlers.length).toBeGreaterThan(0);
      pointerHandlers.forEach((h) => h({ matches: false }));
      await page.updateComplete;
      expect(textarea().getAttribute('aria-label')).toContain('Press Enter to send');
    } finally {
      window.matchMedia = origMatchMedia;
    }
  });
});

