// @vitest-environment happy-dom
/// <reference types="vite/client" />

import { afterEach, describe, expect, it, vi } from 'vitest';

import { watchMediaQuery } from '../src/utils/media-query';
import '../src/pages/nodes-page';
import type { HomeAssistant, HassEvent } from '../src/types';

// Safari before 14 gives MediaQueryList only addListener/removeListener.
// Calling addEventListener there throws, which stopped the Nodes tab from
// loading its list on those browsers.

type Handler = (e: { matches: boolean }) => void;

function legacyMediaQueryList(matches: boolean) {
  const handlers: Handler[] = [];
  return {
    handlers,
    mql: {
      matches,
      media: '(max-width: 870px)',
      addListener: (h: Handler) => handlers.push(h),
      removeListener: (h: Handler) => {
        const i = handlers.indexOf(h);
        if (i >= 0) handlers.splice(i, 1);
      },
    },
  };
}

const realMatchMedia = window.matchMedia;

afterEach(() => {
  window.matchMedia = realMatchMedia;
  document.body.innerHTML = '';
});

describe('watchMediaQuery', () => {
  it('uses addListener when the browser has no addEventListener', () => {
    const legacy = legacyMediaQueryList(true);
    window.matchMedia = (() => legacy.mql) as unknown as typeof window.matchMedia;
    const seen: boolean[] = [];
    const watch = watchMediaQuery('(max-width: 870px)', (m) => seen.push(m));
    expect(watch.matches).toBe(true);
    expect(legacy.handlers).toHaveLength(1);
    legacy.handlers[0]({ matches: false });
    expect(seen).toEqual([false]);
    watch.stop();
    expect(legacy.handlers).toHaveLength(0);
  });

  it('uses addEventListener when the browser has it', () => {
    const add = vi.fn();
    const remove = vi.fn();
    window.matchMedia = (() => ({
      matches: false,
      addEventListener: add,
      removeEventListener: remove,
    })) as unknown as typeof window.matchMedia;
    const watch = watchMediaQuery('(max-width: 870px)', () => {});
    expect(add).toHaveBeenCalledWith('change', expect.any(Function));
    watch.stop();
    expect(remove).toHaveBeenCalledWith('change', add.mock.calls[0][1]);
  });
});

describe('pages on a browser with only addListener', () => {
  it('the Nodes tab still loads its counts and list', async () => {
    const legacy = legacyMediaQueryList(false);
    window.matchMedia = (() => legacy.mql) as unknown as typeof window.matchMedia;
    const callWS = vi.fn(async (msg: Record<string, unknown>) => {
      if (msg.type === 'meshcore_chat/get_contacts_paginated') {
        return { contacts: [], total: 0, counts: { clients: 0, repeaters: 0, room_servers: 0, sensors: 0 } };
      }
      if (msg.type === 'meshcore_chat/get_node_counts') return { all: 0, added: 0, discovered: 0 };
      return {};
    });
    const el = document.createElement('meshcore-nodes-page') as HTMLElement & {
      hass?: HomeAssistant;
      config?: { entry_id: string };
      updateComplete: Promise<boolean>;
    };
    el.hass = {
      states: {},
      entities: {},
      user: { is_admin: true },
      callWS,
      connection: {
        subscribeEvents: async (_cb: (event: HassEvent) => void, _t: string): Promise<() => void> => () => {},
      },
    } as unknown as HomeAssistant;
    el.config = { entry_id: 'e1' };
    document.body.appendChild(el);
    await el.updateComplete;
    const types = callWS.mock.calls.map((c) => (c[0] as { type: string }).type);
    expect(types).toContain('meshcore_chat/get_node_counts');
    expect(legacy.handlers).toHaveLength(1);
    el.remove();
    expect(legacy.handlers).toHaveLength(0);
  });

  it('no panel source calls matchMedia except the shared helper', () => {
    const sources = import.meta.glob('../src/**/*.ts', {
      query: '?raw',
      import: 'default',
      eager: true,
    }) as Record<string, string>;
    const offenders = Object.entries(sources)
      .filter(([file, text]) => !file.endsWith('utils/media-query.ts') && /matchMedia\s*\(/.test(text))
      .map(([file]) => file);
    expect(offenders).toEqual([]);
  });
});
