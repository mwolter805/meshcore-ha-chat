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
  DEFAULT_MESSAGE_TIME,
  DEFAULT_SHOW_HOPS,
  MESSAGE_TIME,
  MESSAGE_TIME_CHANGED_EVENT,
  MESSAGE_TIME_STORAGE_KEY,
  MessageTimeController,
  SHOW_HOPS_CHANGED_EVENT,
  SHOW_HOPS_STORAGE_KEY,
  ShowHopsController,
  readMessageTime,
  readShowHops,
  writeMessageTime,
  writeShowHops,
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

describe('the saved message time', () => {
  beforeEach(() => { stubLocalStorage(); });
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('defaults to time since when nothing is saved', () => {
    expect(DEFAULT_MESSAGE_TIME).toBe(MESSAGE_TIME.SINCE);
    expect(MESSAGE_TIME.SINCE).toBe('relative');
    expect(readMessageTime()).toBe('relative');
  });

  it('reads a saved clock time', () => {
    window.localStorage.setItem(MESSAGE_TIME_STORAGE_KEY, 'clock');
    expect(readMessageTime()).toBe('clock');
  });

  it.each(['', 'time', 'datetime', 'CLOCK', 'null'])('falls back to time since for %j', (stored) => {
    window.localStorage.setItem(MESSAGE_TIME_STORAGE_KEY, stored);
    expect(readMessageTime()).toBe('relative');
    expect(new MessageTimeController(mockHost()).value).toBe('relative');
  });

  it('falls back to time since when storage cannot be read', () => {
    vi.stubGlobal('localStorage', undefined);
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() { throw new DOMException('blocked', 'SecurityError'); },
    });
    expect(readMessageTime()).toBe('relative');
    expect(readShowHops()).toBe(false);
  });

  it('saves under its own key, tells the page and updates a controller', () => {
    const changed = vi.fn();
    window.addEventListener(MESSAGE_TIME_CHANGED_EVENT, changed);
    const host = mockHost();
    const c = new MessageTimeController(host);
    c.hostConnected();
    c.set(MESSAGE_TIME.CLOCK);
    window.removeEventListener(MESSAGE_TIME_CHANGED_EVENT, changed);
    expect(window.localStorage.getItem(MESSAGE_TIME_STORAGE_KEY)).toBe('clock');
    expect(window.localStorage.getItem(CHAT_ORDER_STORAGE_KEY)).toBeNull();
    expect(changed).toHaveBeenCalledTimes(1);
    expect(c.value).toBe('clock');
    expect(host.updates).toBe(1);
    c.hostDisconnected();
  });

  it('updates on a change from another tab, but not for other keys', () => {
    const c = new MessageTimeController(mockHost());
    c.hostConnected();
    window.localStorage.setItem(MESSAGE_TIME_STORAGE_KEY, 'clock');
    window.dispatchEvent(new StorageEvent('storage', { key: CHAT_ORDER_STORAGE_KEY }));
    expect(c.value).toBe('relative');
    window.dispatchEvent(new StorageEvent('storage', { key: MESSAGE_TIME_STORAGE_KEY }));
    expect(c.value).toBe('clock');
    c.hostDisconnected();
  });

  it('does not throw when saving fails', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const storage = { ...stubLocalStorage(), setItem: () => { throw new DOMException('full', 'QuotaExceededError'); } };
    vi.stubGlobal('localStorage', storage);
    Object.defineProperty(window, 'localStorage', { value: storage, configurable: true });
    expect(() => writeMessageTime(MESSAGE_TIME.CLOCK)).not.toThrow();
    expect(() => writeShowHops(true)).not.toThrow();
    expect(warn).toHaveBeenCalledTimes(2);
  });
});

describe('the saved hop count switch', () => {
  beforeEach(() => { stubLocalStorage(); });
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('is off when nothing is saved', () => {
    expect(DEFAULT_SHOW_HOPS).toBe(false);
    expect(readShowHops()).toBe(false);
  });

  it.each([['true', true], ['false', false], ['1', false], ['yes', false], ['', false]])(
    'reads %j as %s',
    (stored, expected) => {
      window.localStorage.setItem(SHOW_HOPS_STORAGE_KEY, stored);
      expect(readShowHops()).toBe(expected);
    },
  );

  it('saves both ways and updates a controller', () => {
    const changed = vi.fn();
    window.addEventListener(SHOW_HOPS_CHANGED_EVENT, changed);
    const c = new ShowHopsController(mockHost());
    c.hostConnected();
    writeShowHops(true);
    expect(window.localStorage.getItem(SHOW_HOPS_STORAGE_KEY)).toBe('true');
    expect(c.value).toBe(true);
    writeShowHops(false);
    expect(window.localStorage.getItem(SHOW_HOPS_STORAGE_KEY)).toBe('false');
    expect(c.value).toBe(false);
    window.removeEventListener(SHOW_HOPS_CHANGED_EVENT, changed);
    expect(changed).toHaveBeenCalledTimes(2);
    c.hostDisconnected();
  });

  it('updates on a change from another tab', () => {
    const c = new ShowHopsController(mockHost());
    c.hostConnected();
    window.localStorage.setItem(SHOW_HOPS_STORAGE_KEY, 'true');
    window.dispatchEvent(new StorageEvent('storage', { key: SHOW_HOPS_STORAGE_KEY }));
    expect(c.value).toBe(true);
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

  const timeSelect = () => page.shadowRoot!.querySelector('#message-time-select') as HTMLSelectElement;
  const hopsBox = () => page.shadowRoot!.querySelector('#show-hops-toggle') as HTMLInputElement;

  it('offers Message time, with time since selected, and Show hop count, off', async () => {
    await mount('loaded');
    const options = Array.from(timeSelect().options).map((o) => [o.value, o.textContent?.trim()]);
    expect(options).toEqual([['relative', 'Time since'], ['clock', 'Clock time']]);
    expect(timeSelect().querySelector('option[selected]')?.getAttribute('value')).toBe('relative');
    expect(page.shadowRoot!.querySelector('label[for="message-time-select"]')?.textContent?.trim()).toBe('Message time');
    expect(hopsBox().type).toBe('checkbox');
    expect(hopsBox().checked).toBe(false);
    expect(hopsBox().closest('label')?.textContent).toContain('Show hop count');
  });

  it.each(['loading', 'error'] as const)('offers both while the radio settings are %s', async (state) => {
    await mount(state);
    expect(timeSelect()).toBeTruthy();
    expect(hopsBox()).toBeTruthy();
  });

  it('saves both and shows them again after a reload', async () => {
    await mount('loaded');
    timeSelect().value = 'clock';
    timeSelect().dispatchEvent(new Event('change'));
    hopsBox().checked = true;
    hopsBox().dispatchEvent(new Event('change'));
    await page.updateComplete;
    expect(window.localStorage.getItem(MESSAGE_TIME_STORAGE_KEY)).toBe('clock');
    expect(window.localStorage.getItem(SHOW_HOPS_STORAGE_KEY)).toBe('true');
    // A reload: a new page reads what this browser saved.
    page.remove();
    await mount('loaded');
    expect(timeSelect().querySelector('option[selected]')?.getAttribute('value')).toBe('clock');
    expect(hopsBox().checked).toBe(true);
    hopsBox().checked = false;
    hopsBox().dispatchEvent(new Event('change'));
    await page.updateComplete;
    expect(window.localStorage.getItem(SHOW_HOPS_STORAGE_KEY)).toBe('false');
  });
});
