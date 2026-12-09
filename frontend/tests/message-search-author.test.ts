// @vitest-environment happy-dom

// Search results for a room server conversation show who wrote each post,
// with the same fallback as the message bubble. Results without the room
// fields (older meshcore-ha, or any non-room message) show the sender.

import { afterEach, describe, expect, it } from 'vitest';
import '../src/components/message-search';
import type { SearchResult } from '../src/api';

type Search = HTMLElement & {
  _results: SearchResult[];
  _hasSearched: boolean;
  updateComplete: Promise<boolean>;
};

function result(over: Partial<SearchResult>): SearchResult {
  return {
    id: 'r1',
    sender: 'Hilltop Room',
    text: 'Anyone seen the new repeater?',
    timestamp: '2026-12-08T10:42:00',
    entity_id: 'binary_sensor.room',
    conversation_name: 'Hilltop Room',
    ...over,
  };
}

async function show(results: SearchResult[]): Promise<{ el: Search; senders: string[] }> {
  const el = document.createElement('meshcore-message-search') as unknown as Search;
  document.body.appendChild(el);
  el._results = results;
  el._hasSearched = true;
  await el.updateComplete;
  const senders = Array.from(el.shadowRoot!.querySelectorAll('.result-sender')).map((n) => n.textContent ?? '');
  return { el, senders };
}

describe('message-search room post author', () => {
  let el: Search | null = null;
  afterEach(() => el?.remove());

  it('shows the writer instead of the room name', async () => {
    const out = await show([result({ author: 'Dana', signature: 'a1b2c3d4' })]);
    el = out.el;
    expect(out.senders).toEqual(['Dana']);
    expect(el.shadowRoot!.querySelector('.result-conversation')?.textContent).toBe('Hilltop Room');
  });

  it('shows Unknown plus the key prefix when the writer is not a contact', async () => {
    const out = await show([result({ author: null, signature: 'a1b2c3d4' })]);
    el = out.el;
    expect(out.senders).toEqual(['Unknown (a1b2c3)']);
  });

  it('shows the sender when the result has no room fields', async () => {
    const out = await show([result({}), result({ id: 'r2', sender: 'Sam' })]);
    el = out.el;
    expect(out.senders).toEqual(['Hilltop Room', 'Sam']);
  });
});
