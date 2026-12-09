// @vitest-environment happy-dom

import { describe, expect, it } from 'vitest';
import { html, render } from 'lit';
import '../src/components/message-bubble';
import type { ChatMessage, MessageGroup } from '../src/types';

function outgoingGroup(over: Partial<ChatMessage>): MessageGroup {
  const msg: ChatMessage = {
    id: 'optimistic_1',
    sender: 'Me',
    text: 'Anyone on the hill tonight?',
    timestamp: new Date('2026-12-09T10:42:00Z'),
    isOutgoing: true,
    isSystem: false,
    raw: 'Me: Anyone on the hill tonight?',
    mentions: [],
    ...over,
  };
  return { sender: 'Me', isOutgoing: true, isSystem: false, messages: [msg], startTime: msg.timestamp, endTime: msg.timestamp };
}

async function mountBubble(group: MessageGroup) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  render(html`<meshcore-message-bubble .group=${group}></meshcore-message-bubble>`, container);
  const el = container.querySelector('meshcore-message-bubble') as HTMLElement & { updateComplete: Promise<unknown> };
  await el.updateComplete;
  return el;
}

describe('message-bubble failure reason', () => {
  it('shows the reason line under a failed outgoing message', async () => {
    const el = await mountBubble(outgoingGroup({
      deliveryStatus: { status: 'failed', collecting: false },
      failureReason: 'Not sent: too much recent traffic. Try again in about 12 seconds.',
    }));
    const line = el.shadowRoot!.querySelector('.send-failure');
    expect(line?.textContent).toBe('Not sent: too much recent traffic. Try again in about 12 seconds.');
    expect(el.shadowRoot!.querySelector('.delivery-status')?.textContent).toBe('Failed');
  });

  it('shows no reason line for a failed message that has no reason (older data)', async () => {
    const el = await mountBubble(outgoingGroup({ deliveryStatus: { status: 'failed', collecting: false } }));
    expect(el.shadowRoot!.querySelector('.send-failure')).toBeNull();
    expect(el.shadowRoot!.querySelector('.delivery-status')?.textContent).toBe('Failed');
  });

  it('shows no reason line unless the message failed', async () => {
    const el = await mountBubble(outgoingGroup({
      deliveryStatus: { status: 'sent', collecting: false },
      failureReason: 'Not sent: stale',
    }));
    expect(el.shadowRoot!.querySelector('.send-failure')).toBeNull();
  });

  it('escapes the reason text', async () => {
    const el = await mountBubble(outgoingGroup({
      deliveryStatus: { status: 'failed', collecting: false },
      failureReason: 'Not sent: <img src=x onerror=alert(1)>',
    }));
    expect(el.shadowRoot!.querySelector('.send-failure img')).toBeNull();
  });
});
