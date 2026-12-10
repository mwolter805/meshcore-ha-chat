// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import {
  CHAT_ORDER,
  CHAT_ORDER_CHANGED_EVENT,
  CHAT_ORDER_STORAGE_KEY,
  ChatOrderController,
  DEFAULT_CHAT_ORDER,
  readChatOrder,
  writeChatOrder,
} from '../src/components/chat-settings';
import '../src/pages/settings-page';
import type { DeviceConfig } from '../src/types';

vi.mock('../src/api', async (original) => ({
  ...await original<typeof import('../src/api')>(),
  getDeviceConfig: vi.fn(),
  setDeviceConfig: vi.fn(),
}));

/** A plain in-memory storage, so each test starts empty. */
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
  return storage;
}

function mockHost(): ReactiveControllerHost & { controllers: ReactiveController[]; updates: number } {
  return {
    controllers: [] as ReactiveController[],
    updates: 0,
    updateComplete: Promise.resolve(true),
    addController(c: ReactiveController) { this.controllers.push(c); },
    removeController() {},
    requestUpdate() { this.updates += 1; },
  };
}

describe('the saved chat order', () => {
  beforeEach(() => { stubLocalStorage(); });
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('defaults to latest activity when nothing is saved', () => {
    expect(DEFAULT_CHAT_ORDER).toBe(CHAT_ORDER.RECENT);
    expect(readChatOrder()).toBe(CHAT_ORDER.RECENT);
  });

  it('reads a saved fixed order', () => {
    window.localStorage.setItem(CHAT_ORDER_STORAGE_KEY, 'fixed');
    expect(readChatOrder()).toBe(CHAT_ORDER.FIXED);
  });

  it.each(['', 'device', 'RECENT', '{"sortOrder":"device"}', 'null'])(
    'falls back to the default for an unknown saved value %j',
    (stored) => {
      window.localStorage.setItem(CHAT_ORDER_STORAGE_KEY, stored);
      expect(readChatOrder()).toBe(CHAT_ORDER.RECENT);
      expect(new ChatOrderController(mockHost()).value).toBe(CHAT_ORDER.RECENT);
    },
  );

  it('falls back to the default when storage cannot be read', () => {
    vi.stubGlobal('localStorage', undefined);
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('blocked', 'SecurityError'); },
    });
    expect(readChatOrder()).toBe(CHAT_ORDER.RECENT);
  });

  it('saves under its own key and tells the page', () => {
    const changed = vi.fn();
    window.addEventListener(CHAT_ORDER_CHANGED_EVENT, changed);
    writeChatOrder(CHAT_ORDER.FIXED);
    window.removeEventListener(CHAT_ORDER_CHANGED_EVENT, changed);
    expect(window.localStorage.getItem(CHAT_ORDER_STORAGE_KEY)).toBe('fixed');
    expect(changed).toHaveBeenCalledTimes(1);
  });

  it('does not throw when saving fails', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const storage = { ...stubLocalStorage(), setItem: () => { throw new DOMException('full', 'QuotaExceededError'); } };
    vi.stubGlobal('localStorage', storage);
    Object.defineProperty(window, 'localStorage', { value: storage, configurable: true });
    expect(() => writeChatOrder(CHAT_ORDER.FIXED)).not.toThrow();
    expect(warn).toHaveBeenCalled();
  });

  it('updates a connected controller on a change made on this page, both ways', () => {
    const host = mockHost();
    const c = new ChatOrderController(host);
    c.hostConnected();
    writeChatOrder(CHAT_ORDER.FIXED);
    expect(c.value).toBe(CHAT_ORDER.FIXED);
    writeChatOrder(CHAT_ORDER.RECENT);
    expect(c.value).toBe(CHAT_ORDER.RECENT);
    expect(host.updates).toBe(2);
    c.hostDisconnected();
    writeChatOrder(CHAT_ORDER.FIXED);
    expect(c.value).toBe(CHAT_ORDER.RECENT);
  });

  it('updates on a change from another tab, but not for other keys', () => {
    const host = mockHost();
    const c = new ChatOrderController(host);
    c.hostConnected();
    window.localStorage.setItem(CHAT_ORDER_STORAGE_KEY, 'fixed');
    window.dispatchEvent(new StorageEvent('storage', { key: 'meshcore-hidden-sensors' }));
    expect(c.value).toBe(CHAT_ORDER.RECENT);
    window.dispatchEvent(new StorageEvent('storage', { key: CHAT_ORDER_STORAGE_KEY }));
    expect(c.value).toBe(CHAT_ORDER.FIXED);
    c.hostDisconnected();
  });
});

type TestPage = HTMLElement & {
  updateComplete: Promise<boolean>;
  _deviceConfig: DeviceConfig | null;
  _loading: boolean;
  _error: string | null;
};

describe('the Chat card on the Settings page', () => {
  let page: TestPage;

  beforeEach(() => { stubLocalStorage(); });
  afterEach(() => { page?.remove(); vi.unstubAllGlobals(); });

  async function mount(state: 'loaded' | 'loading' | 'error') {
    page = document.createElement('meshcore-settings-page') as unknown as TestPage;
    page._deviceConfig = state === 'loaded'
      ? { name: 'Test radio', firmware_version: '1.17.1', hardware_model: 'Test', pubkey: 'test', max_channels: 8 }
      : null;
    page._loading = state === 'loading';
    page._error = state === 'error' ? 'Could not read the radio' : null;
    document.body.appendChild(page);
    await page.updateComplete;
    return page;
  }

  const cardTitles = () =>
    Array.from(page.shadowRoot!.querySelectorAll('.settings-grid > .device-section .card-title'))
      .map((el) => el.textContent?.trim());
  const select = () => page.shadowRoot!.querySelector('#chat-order-select') as HTMLSelectElement;

  it('is the last card, after the radio cards', async () => {
    await mount('loaded');
    expect(cardTitles()).toEqual(['General', 'Radio', 'Location', 'Chat']);
  });

  it.each(['loading', 'error'] as const)('is still shown while the radio settings are %s', async (state) => {
    await mount(state);
    expect(cardTitles()).toEqual(['Chat']);
    expect(select()).toBeTruthy();
  });

  it('offers the two choices, with latest activity selected by default', async () => {
    await mount('loaded');
    const options = Array.from(select().options).map((o) => [o.value, o.textContent?.trim()]);
    expect(options).toEqual([['recent', 'Latest activity'], ['fixed', 'Fixed order']]);
    expect(select().querySelector('option[selected]')?.getAttribute('value')).toBe('recent');
    expect(page.shadowRoot!.querySelector('label[for="chat-order-select"]')?.textContent?.trim()).toBe('Chat order');
    // No reset button and no red "Browser Storage" box.
    expect(page.shadowRoot!.textContent).not.toMatch(/Browser Storage|Reset to Defaults/);
  });

  it('shows a saved fixed order and saves a change', async () => {
    window.localStorage.setItem(CHAT_ORDER_STORAGE_KEY, 'fixed');
    await mount('loaded');
    expect(select().querySelector('option[selected]')?.getAttribute('value')).toBe('fixed');
    select().value = 'recent';
    select().dispatchEvent(new Event('change'));
    await page.updateComplete;
    expect(window.localStorage.getItem(CHAT_ORDER_STORAGE_KEY)).toBe('recent');
    expect(select().querySelector('option[selected]')?.getAttribute('value')).toBe('recent');
  });
});
