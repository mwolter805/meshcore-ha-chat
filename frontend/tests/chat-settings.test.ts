// @vitest-environment happy-dom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import {
  CHAT_SORT_ORDER,
  ChatSettingsController,
  MeshcoreChatSettings,
  SETTINGS_SCHEMA,
} from '../src/components/chat-settings';


const STORAGE_KEY = 'meshcore-ha-chat:settings';

/**
 * Lightweight mock of a LitElement ReactiveControllerHost for isolated controller tests
 */
function createMockHost(): ReactiveControllerHost & {
  controllers: ReactiveController[];
  updateCount: number;
} {
  const host = {
    controllers: [] as ReactiveController[],
    updateCount: 0,
    updateComplete: Promise.resolve(true),
    addController(controller: ReactiveController) {
      this.controllers.push(controller);
    },
    removeController(controller: ReactiveController) {
      const idx = this.controllers.indexOf(controller);
      if (idx >= 0) this.controllers.splice(idx, 1);
    },
    requestUpdate() {
      this.updateCount += 1;
    },
  };
  return host;
}

/**
 * Add in fake storage because of incompatibilities with node, happy dom, and the test environment
 */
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

describe('ChatSettingsController', () => {
  beforeEach(() => {
    stubLocalStorage();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('initializes with default values from SETTINGS_SCHEMA when storage is empty', () => {
    const host = createMockHost();
    const controller = new ChatSettingsController(host);

    expect(controller.value.sortOrder).toBe(CHAT_SORT_ORDER.RECENT);
    expect(host.controllers).toContain(controller);
  });

  it('loads persisted settings from window.localStorage on initialization', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ sortOrder: CHAT_SORT_ORDER.DEVICE }));

    const host = createMockHost();
    const controller = new ChatSettingsController(host);

    expect(controller.value.sortOrder).toBe(CHAT_SORT_ORDER.DEVICE);
  });

  it('falls back safely to defaults when window.localStorage contains malformed JSON', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not-valid-json');

    const host = createMockHost();
    const controller = new ChatSettingsController(host);

    expect(controller.value.sortOrder).toBe(CHAT_SORT_ORDER.RECENT);
  });

  it('persists updates to window.localStorage, triggers host update, and dispatches change event', () => {
    const host = createMockHost();
    const controller = new ChatSettingsController(host);
    const eventSpy = vi.fn();
    window.addEventListener('meshcore-settings-changed', eventSpy);

    controller.update({ sortOrder: CHAT_SORT_ORDER.DEVICE });

    expect(controller.value.sortOrder).toBe(CHAT_SORT_ORDER.DEVICE);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual({
      sortOrder: CHAT_SORT_ORDER.DEVICE,
    });
    expect(host.updateCount).toBe(1);
    expect(eventSpy).toHaveBeenCalledTimes(1);

    window.removeEventListener('meshcore-settings-changed', eventSpy);
  });

  it('resets settings back to defaults and updates storage', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ sortOrder: CHAT_SORT_ORDER.DEVICE }));
    const host = createMockHost();
    const controller = new ChatSettingsController(host);

    controller.reset();

    expect(controller.value.sortOrder).toBe(CHAT_SORT_ORDER.RECENT);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual({
      sortOrder: CHAT_SORT_ORDER.RECENT,
    });
    expect(host.updateCount).toBe(1);
  });

  it('syncs automatically across multiple controller instances via custom events and storage events', () => {
    const hostA = createMockHost();
    const hostB = createMockHost();
    const controllerA = new ChatSettingsController(hostA);
    const controllerB = new ChatSettingsController(hostB);

    controllerA.hostConnected();
    controllerB.hostConnected();

    // Update from controller A should notify controller B
    controllerA.update({ sortOrder: CHAT_SORT_ORDER.DEVICE });
    expect(controllerB.value.sortOrder).toBe(CHAT_SORT_ORDER.DEVICE);
    expect(hostB.updateCount).toBe(1);

    // Simulate external browser tab modifying window.localStorage
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ sortOrder: CHAT_SORT_ORDER.RECENT }));
    window.dispatchEvent(new StorageEvent('storage', { key: STORAGE_KEY }));

    expect(controllerA.value.sortOrder).toBe(CHAT_SORT_ORDER.RECENT);
    expect(controllerB.value.sortOrder).toBe(CHAT_SORT_ORDER.RECENT);

    controllerA.hostDisconnected();
    controllerB.hostDisconnected();
  });

  it('handles window.localStorage write errors gracefully without throwing', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const throwingStorage = {
      ...stubLocalStorage(),
      setItem: () => {
        throw new DOMException('QuotaExceededError');
      },
    };
    vi.stubGlobal('localStorage', throwingStorage);
    Object.defineProperty(window, 'localStorage', {
      value: throwingStorage,
      configurable: true,
    });

    const host = createMockHost();
    const controller = new ChatSettingsController(host);

    expect(() => controller.update({ sortOrder: CHAT_SORT_ORDER.DEVICE })).not.toThrow();
    expect(warnSpy).toHaveBeenCalled();
  });

});

describe('<meshcore-chat-settings> UI component', () => {
  let element: MeshcoreChatSettings;

  beforeEach(async () => {
    stubLocalStorage();
    element = document.createElement('meshcore-chat-settings') as MeshcoreChatSettings;
    document.body.appendChild(element);
    await element.updateComplete;
  });

  afterEach(() => {
    element.remove();
    vi.unstubAllGlobals();
  });

  it('renders into Light DOM (createRenderRoot returns this) with matching class names', () => {
    expect(element.shadowRoot).toBeNull();
    const rows = element.querySelectorAll('.section-row');
    expect(rows.length).toBe(SETTINGS_SCHEMA.length);
  });

  it('renders the select dropdown with all configured options and default selected', () => {
    const select = element.querySelector('select.form-select') as HTMLSelectElement;
    expect(select).not.toBeNull();
    expect(select.value).toBe(CHAT_SORT_ORDER.RECENT);

    const optionValues = Array.from(select.options).map((o) => o.value);
    expect(optionValues).toEqual([CHAT_SORT_ORDER.RECENT, CHAT_SORT_ORDER.DEVICE]);
  });

  it('updates window.localStorage when the user changes the select dropdown', async () => {
    const select = element.querySelector('select.form-select') as HTMLSelectElement;
    select.value = CHAT_SORT_ORDER.DEVICE;
    select.dispatchEvent(new Event('change'));
    await element.updateComplete;

    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual({
      sortOrder: CHAT_SORT_ORDER.DEVICE,
    });
  });

  it('resets the UI and storage when clicking Reset to Defaults', async () => {
    const select = element.querySelector('select.form-select') as HTMLSelectElement;
    select.value = CHAT_SORT_ORDER.DEVICE;
    select.dispatchEvent(new Event('change'));
    await element.updateComplete;

    const resetButton = element.querySelector('button.danger-button') as HTMLButtonElement;
    expect(resetButton).not.toBeNull();
    resetButton.click();
    await element.updateComplete;

    expect(select.value).toBe(CHAT_SORT_ORDER.RECENT);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!)).toEqual({
      sortOrder: CHAT_SORT_ORDER.RECENT,
    });
  });
});

