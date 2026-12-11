// @vitest-environment happy-dom

// The "Message time" and "Show hop count" settings on the message line.
//
// The clock tests fix the time zone and the language, so they assert
// exact strings: Los Angeles is behind UTC, so the UTC date and the local
// date differ in the evening, and a clock that used UTC days would fail.
(globalThis as unknown as { process: { env: Record<string, string> } }).process.env.TZ = 'America/Los_Angeles';

import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { html, render } from 'lit';
import '../src/components/message-bubble';
import {
  copyHops,
  fewestHops,
  formatClockTime,
  formatHops,
  formatRelativeTime,
  formatTimestamp,
  liveRxLogData,
  messageHops,
  toClientMessage,
  toMessageType,
} from '../src/chat/message-parser';
import { MessageStore } from '../src/chat/message-store';
import { DEFAULT_PANEL_CONFIG } from '../src/constants';
import type { ChatMessage, MessageGroup, PanelConfig, StoredMessage } from '../src/types';

type Rx = Array<Record<string, unknown>>;

/** Make the browser's language a fixed one, keeping the options the code passes. */
function useLanguage(locale: string) {
  const time = Date.prototype.toLocaleTimeString;
  const both = Date.prototype.toLocaleString;
  vi.spyOn(Date.prototype, 'toLocaleTimeString').mockImplementation(function (this: Date, _l, o) {
    return time.call(this, locale, o);
  });
  vi.spyOn(Date.prototype, 'toLocaleString').mockImplementation(function (this: Date, _l, o) {
    return both.call(this, locale, o);
  });
}

describe('Clock time', () => {
  beforeAll(() => { vi.useFakeTimers(); });
  afterAll(() => { vi.useRealTimers(); });
  afterEach(() => { vi.restoreAllMocks(); });

  // 2026-12-10 08:00 local (Los Angeles) = 16:00 UTC.
  const NOW = new Date('2026-12-10T16:00:00Z');

  it('shows only the hour and minute for a message from today', () => {
    vi.setSystemTime(NOW);
    useLanguage('en-US');
    expect(formatClockTime(new Date('2026-12-10T15:05:00Z'))).toBe('7:05 AM');
    expect(formatTimestamp(new Date('2026-12-10T15:05:00Z'), 'clock')).toBe('7:05 AM');
  });

  it('shows the date with the hour and minute for an older message', () => {
    vi.setSystemTime(NOW);
    useLanguage('en-US');
    // 2026-12-09 23:30 local.
    expect(formatClockTime(new Date('2026-12-10T07:30:00Z'))).toBe('Dec 9, 11:30 PM');
    expect(formatClockTime(new Date('2026-11-02T18:00:00Z'))).toBe('Nov 2, 10:00 AM');
  });

  it('uses the local day, not the UTC day', () => {
    // Local 2026-12-09 23:00; the UTC date is already the 10th.
    vi.setSystemTime(new Date('2026-12-10T07:00:00Z'));
    useLanguage('en-US');
    // Local 2026-12-09 15:00, UTC 2026-12-09: today locally.
    expect(formatClockTime(new Date('2026-12-09T23:00:00Z'))).toBe('3:00 PM');
    // Local 2026-12-10 01:00 now; a message at local 2026-12-09 23:30 is
    // yesterday although both are 2026-12-10 in UTC.
    vi.setSystemTime(new Date('2026-12-10T09:00:00Z'));
    expect(formatClockTime(new Date('2026-12-10T07:30:00Z'))).toBe('Dec 9, 11:30 PM');
  });

  it('adds the year for a message from an earlier year', () => {
    vi.setSystemTime(new Date('2027-01-01T18:00:00Z'));
    useLanguage('en-US');
    expect(formatClockTime(new Date('2026-12-31T20:15:00Z'))).toBe('Dec 31, 2026, 12:15 PM');
  });

  it('follows the browser language for 12 or 24 hours', () => {
    vi.setSystemTime(NOW);
    useLanguage('en-GB');
    expect(formatClockTime(new Date('2026-12-10T15:05:00Z'))).toBe('7:05');
    expect(formatClockTime(new Date('2026-12-10T07:30:00Z'))).toBe('9 Dec, 23:30');
  });

  it('leaves Time since as it was', () => {
    vi.setSystemTime(NOW);
    const d = new Date('2026-12-10T14:00:00Z');
    expect(formatTimestamp(d, 'relative')).toBe('2h');
    expect(formatTimestamp(d, 'relative')).toBe(formatRelativeTime(d));
  });
});

describe('the hop count of a message', () => {
  it('reads each copy from hop_count, then path_len, then path_nodes', () => {
    expect(copyHops({ hop_count: 4, path_len: 9, path_nodes: ['a'] })).toBe(4);
    expect(copyHops({ path_len: 2, path_nodes: ['a'] })).toBe(2);
    expect(copyHops({ path_nodes: ['a', 'b', 'c'] })).toBe(3);
    expect(copyHops({ hop_count: 0 })).toBe(0);
  });

  it('treats a copy with no count as unknown, never as 0 hops', () => {
    expect(copyHops({ snr: 5 })).toBeNull();
    expect(copyHops({ hop_count: null, path_len: -1 })).toBeNull();
    expect(copyHops({ hop_count: '3' })).toBeNull();
    expect(copyHops({ hop_count: 1.5 })).toBeNull();
  });

  it('takes the fewest hops of all copies heard', () => {
    expect(fewestHops([{ hop_count: 5 }, { hop_count: 2 }, { path_nodes: ['a', 'b', 'c'] }])).toBe(2);
    expect(fewestHops([{ snr: 1 }, { hop_count: 6 }])).toBe(6);
    expect(fewestHops([{ hop_count: 3 }, { hop_count: 0 }])).toBe(0);
  });

  it('gives nothing when no copy carries a count', () => {
    expect(fewestHops(undefined)).toBeNull();
    expect(fewestHops([])).toBeNull();
    expect(fewestHops([{ snr: 1 }, { rssi: -90 }])).toBeNull();
  });

  it('shows a direct message\'s count only when above 0', () => {
    expect(messageHops({ messageType: 'direct', rxLogData: [{ hop_count: 3, synthesized: true }] })).toBe(3);
    // A direct message's 0 may mean direct, routed or unknown: nothing.
    expect(messageHops({ messageType: 'direct', rxLogData: [{ hop_count: 0, synthesized: true }] })).toBeNull();
    expect(messageHops({ messageType: 'direct', rxLogData: [{ snr: 2 }] })).toBeNull();
  });

  it('shows a channel message\'s known 0 as 0 hops', () => {
    expect(messageHops({ messageType: 'channel', rxLogData: [{ hop_count: 3 }, { hop_count: 1 }] })).toBe(1);
    expect(messageHops({ messageType: 'channel', rxLogData: [{ hop_count: 0 }] })).toBe(0);
    // A message whose type is not known keeps the channel rule.
    expect(messageHops({ rxLogData: [{ hop_count: 0 }] })).toBe(0);
    expect(messageHops({ rxLogData: undefined })).toBeNull();
  });

  it('is worded "5 hops", "1 hop", "0 hops"', () => {
    expect(formatHops(5)).toBe('5 hops');
    expect(formatHops(1)).toBe('1 hop');
    expect(formatHops(0)).toBe('0 hops');
  });
});

describe('a live message carries its hop count like a stored one', () => {
  it('builds a single entry from a top-level hop count, as the store does', () => {
    expect(liveRxLogData(undefined, 3)).toEqual([{ hop_count: 3, synthesized: true }]);
    expect(liveRxLogData([], 0)).toEqual([{ hop_count: 0, synthesized: true }]);
    const own: Rx = [{ hop_count: 2 }];
    expect(liveRxLogData(own, 3)).toBe(own);
    expect(liveRxLogData(undefined, undefined)).toBeUndefined();
    expect(liveRxLogData(undefined, null)).toBeUndefined();
  });

  it('names the message type', () => {
    expect(toMessageType('direct')).toBe('direct');
    expect(toMessageType('dm')).toBe('direct');
    expect(toMessageType('channel')).toBe('channel');
    expect(toMessageType('')).toBeUndefined();
    const stored = {
      id: 'a', sender: 'Peer', text: 'hi', timestamp: '2026-12-10T12:00:00Z',
      message_type: 'direct', outgoing: false, rx_log_data: [{ hop_count: 2, synthesized: true }],
      delivery_status: 'sent',
    } as StoredMessage;
    expect(toClientMessage(stored).messageType).toBe('direct');
  });

  it('gives a new direct message its hop count without a reload', () => {
    const store = new MessageStore({ ...DEFAULT_PANEL_CONFIG, node_name: 'Me' } as PanelConfig) as any;
    store._handleRealtimeMessage({
      sender_name: 'Peer', message: 'hi', timestamp: '2026-12-10T12:00:00Z',
      message_type: 'direct', outgoing: false, hop_count: 3,
    });
    const m: ChatMessage = store.messages[0];
    expect(m.rxLogData).toEqual([{ hop_count: 3, synthesized: true }]);
    expect(m.messageType).toBe('direct');
    expect(messageHops(m)).toBe(3);
    store.destroy();
  });
});

function group(msg: Partial<ChatMessage>): MessageGroup {
  const m: ChatMessage = {
    id: 'm1',
    sender: msg.isOutgoing ? 'Me' : 'Alice',
    text: 'hello mesh',
    timestamp: new Date(Date.now() - 2 * 3600 * 1000),
    isOutgoing: false,
    isSystem: false,
    raw: 'hello mesh',
    mentions: [],
    ...msg,
  };
  return { sender: m.sender, isOutgoing: m.isOutgoing, isSystem: false, messages: [m], startTime: m.timestamp, endTime: m.timestamp };
}

// The element's markup without Lit's comment markers: a copy with its
// comment nodes removed, so the comparison sees only what is drawn.
function markupWithoutComments(el: Element): string {
  const copy = el.cloneNode(true) as Element;
  const walker = document.createTreeWalker(copy, NodeFilter.SHOW_COMMENT);
  const comments: Node[] = [];
  while (walker.nextNode()) comments.push(walker.currentNode);
  for (const comment of comments) comment.parentNode?.removeChild(comment);
  return copy.innerHTML;
}

async function mountLine(g: MessageGroup, props: { showHops?: boolean; timestampFormat?: 'relative' | 'clock' } = {}) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  if (props.showHops === undefined && props.timestampFormat === undefined) {
    render(html`<meshcore-message-bubble .group=${g}></meshcore-message-bubble>`, container);
  } else {
    render(
      html`<meshcore-message-bubble .group=${g} .showHops=${props.showHops ?? false}
        .timestampFormat=${props.timestampFormat ?? 'relative'}></meshcore-message-bubble>`,
      container,
    );
  }
  const bubble = container.querySelector('meshcore-message-bubble') as HTMLElement & { updateComplete: Promise<unknown> };
  await bubble.updateComplete;
  const line = bubble.shadowRoot!.querySelector('.timestamp') as HTMLElement;
  return { line, container, html: markupWithoutComments(line) };
}

describe('the message line', () => {
  afterEach(() => { document.body.innerHTML = ''; });

  const heard: Rx = [{ hop_count: 5 }, { hop_count: 7 }];

  it('looks as in 0.4.0 with both settings untouched', async () => {
    // No empty span and no extra space: the same markup 0.4.0 drew.
    const a = await mountLine(group({ floodScope: '#setubal', rxLogData: heard }));
    expect(a.html).toBe('2h · <span class="flood-scope">#setubal</span>');
    const b = await mountLine(group({ rxLogData: heard }));
    expect(b.html).toBe('2h');
    const c = await mountLine(group({ isOutgoing: true, deliveryStatus: { status: 'delivered' } }));
    expect(c.html).toBe('<span class="delivery-status">Delivered</span> · 2h');
  });

  it('adds the hop count at the end of a received message\'s line when switched on', async () => {
    const a = await mountLine(group({ floodScope: '#setubal', rxLogData: heard }), { showHops: true });
    expect(a.line.textContent).toBe('2h · #setubal · 5 hops');
    expect(a.html).toBe('2h · <span class="flood-scope">#setubal</span> · <span class="hop-count">5 hops</span>');
    const one = await mountLine(group({ rxLogData: [{ hop_count: 1 }] }), { showHops: true });
    expect(one.line.textContent).toBe('2h · 1 hop');
    const zero = await mountLine(group({ rxLogData: [{ path_len: 0 }] }), { showHops: true });
    expect(zero.line.textContent).toBe('2h · 0 hops');
  });

  it('shows no hop count where the message carries none', async () => {
    const none = await mountLine(group({}), { showHops: true });
    expect(none.html).toBe('2h');
    const unknown = await mountLine(group({ rxLogData: [{ snr: 4 }] }), { showHops: true });
    expect(unknown.html).toBe('2h');
  });

  it('shows a direct message\'s count only when above 0, and a channel message\'s 0', async () => {
    const dm0 = await mountLine(group({ messageType: 'direct', rxLogData: [{ hop_count: 0, synthesized: true }] }), { showHops: true });
    expect(dm0.html).toBe('2h');
    const dm3 = await mountLine(group({ messageType: 'direct', rxLogData: [{ hop_count: 3, synthesized: true }] }), { showHops: true });
    expect(dm3.line.textContent).toBe('2h · 3 hops');
    const ch0 = await mountLine(group({ messageType: 'channel', rxLogData: [{ hop_count: 0 }] }), { showHops: true });
    expect(ch0.line.textContent).toBe('2h · 0 hops');
  });

  it('never shows a hop count on a sent message', async () => {
    const sent = await mountLine(group({ isOutgoing: true, rxLogData: heard }), { showHops: true });
    expect(sent.line.querySelector('.hop-count')).toBeNull();
    expect(sent.line.textContent).toBe('2h');
  });

  it('uses Clock time when chosen', async () => {
    const ts = new Date(Date.now() - 2 * 3600 * 1000);
    const a = await mountLine(group({ timestamp: ts }), { timestampFormat: 'clock' });
    expect(a.line.textContent).toBe(formatClockTime(ts));
    expect(a.line.textContent).not.toBe('2h');
  });
});

describe('the details window route of a direct message', () => {
  afterEach(() => { document.body.innerHTML = ''; });

  /** Open the details window of the first message and return its Route line, or null. */
  async function routeOf(msg: Partial<ChatMessage>): Promise<string | null> {
    const { container } = await mountLine(group(msg));
    const bubble = container.querySelector('meshcore-message-bubble') as HTMLElement & { updateComplete: Promise<unknown> };
    (bubble.shadowRoot!.querySelector('.bubble') as HTMLElement).click();
    await bubble.updateComplete;
    const route = bubble.shadowRoot!.querySelector('.message-dialog-route');
    return route ? route.textContent!.trim().replace(/\s+/g, ' ') : null;
  }

  function stored(rx: Rx, type: 'direct' | 'channel'): ChatMessage {
    return toClientMessage({
      id: 's1', sender: 'Peer', text: 'hi', timestamp: new Date(Date.now() - 7200000).toISOString(),
      message_type: type, outgoing: false, rx_log_data: rx, delivery_status: 'sent',
    } as StoredMessage);
  }

  it('shows no count for a live direct message with 0', async () => {
    const store = new MessageStore({ ...DEFAULT_PANEL_CONFIG, node_name: 'Me' } as PanelConfig) as any;
    store._handleRealtimeMessage({
      sender_name: 'Peer', message: 'hi', timestamp: new Date(Date.now() - 7200000).toISOString(),
      message_type: 'direct', outgoing: false, hop_count: 0,
    });
    const live: ChatMessage = store.messages[0];
    store.destroy();
    expect(live.rxLogData).toEqual([{ hop_count: 0, synthesized: true }]);
    // Nothing but the count to show: no Route line at all.
    expect(await routeOf(live)).toBeNull();
  });

  it('shows only the signal values for a stored direct message with 0', async () => {
    const m = stored([{ hop_count: 0, synthesized: true, snr: 6.5 }], 'direct');
    expect(await routeOf(m)).toBe('Route: SNR: 6.5');
  });

  it('still shows the count of a direct message that came over 3 hops', async () => {
    const m = stored([{ hop_count: 3, synthesized: true, snr: -2 }], 'direct');
    expect(await routeOf(m)).toBe('Route: 3 hops · SNR: -2');
  });

  it('leaves channel messages as they were', async () => {
    expect(await routeOf(stored([{ hop_count: 0, snr: 4 }], 'channel'))).toBe('Route: 0 hops · SNR: 4');
    expect(await routeOf(stored([{ snr: 4 }, { path_nodes: ['ab12', 'cd34'], hop_count: 2 }], 'channel')))
      .toBe('Route: 0 hops · SNR: 4 | AB12 > CD34');
  });
});
