 // @vitest-environment happy-dom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { HomeAssistant, MeshCoreDevice } from '../src/types';

vi.mock('../src/api', async (original) => ({
  ...await original<typeof import('../src/api')>(),
  getDevices: vi.fn(async () => []),
  getContacts: vi.fn(async () => []),
  getChannels: vi.fn(async () => []),
  getUnreadAndLastRead: vi.fn(async () => ({ unread: {}, last_read: {} })),
  getDeviceConfig: vi.fn(async () => ({})),
  getNeighbors: vi.fn(async () => []),
  getManagedDevices: vi.fn(),
}));

vi.mock('../src/utils/classify-entity', async (original) => ({
  ...await original<typeof import('../src/utils/classify-entity')>(),
  loadMeshcoreEntityRegistry: vi.fn(async () => ({
    deviceEntities: {},
    meshcoreDeviceMap: {},
  })),
}));

import { getDevices, getManagedDevices } from '../src/api';
import '../src/pages/settings-page';
import '../src/pages/devices-page';
import '../src/meshcore-chat-panel';

const COMPANION_UPDATE = 'update.meshcore_aaaaaa_firmware';
const REPEATER_UPDATE = 'update.meshcore_bbbbbbbbbb_firmware';
const OTHER_RADIO_UPDATE = 'update.meshcore_other_firmware';

function updateState(entityId: string, state: string, extra: Record<string, unknown> = {}) {
  return {
    entity_id: entityId,
    state,
    attributes: {
      installed_version: '1.16.0',
      latest_version: '1.19.0',
      release_url: 'https://github.com/meshcore-dev/MeshCore/releases/tag/repeater-v1.19.0',
      ...extra,
    },
  };
}

/** Event callbacks the panel registered, by event type. */
let eventHandlers: Record<string, (e: unknown) => void> = {};

function makeHass(states: Record<string, unknown>): HomeAssistant {
  return {
    states,
    entities: {},
    callApi: async () => ({}) as never,
    callService: async () => {},
    callWS: vi.fn(async () => ({})),
    connection: {
      subscribeEvents: async (cb: (e: unknown) => void, type: string) => {
        eventHandlers[type] = cb;
        return () => {};
      },
    },
    themes: { darkMode: false },
    language: 'en',
    locale: {},
    dockedSidebar: 'docked',
  } as unknown as HomeAssistant;
}

const radio = (over: Partial<MeshCoreDevice> = {}): MeshCoreDevice => ({
  entry_id: 'radio-a',
  name: 'Test Radio',
  pubkey: 'aa'.repeat(32),
  pubkey_prefix: 'aa'.repeat(6),
  firmware: '1.16.0',
  connected: true,
  firmware_update_entity_id: COMPANION_UPDATE,
  repeater_firmware_update_entity_ids: [REPEATER_UPDATE],
  ...over,
});

type Page = HTMLElement & { updateComplete: Promise<boolean>; [key: string]: unknown };
let mounted: HTMLElement | undefined;

afterEach(() => {
  mounted?.remove();
  eventHandlers = {};
  vi.clearAllMocks();
});

function banner(el: HTMLElement): HTMLElement | null {
  return el.shadowRoot!.querySelector('.fw-notice');
}

async function mountSettings(hass: HomeAssistant, device: MeshCoreDevice): Promise<Page> {
  const page = document.createElement('meshcore-settings-page') as unknown as Page;
  page._deviceConfig = {
    name: device.name, firmware_version: '1.16.0', hardware_model: 'x', pubkey: 'k', max_channels: 8,
  };
  page._loading = false;
  page.hass = hass;
  page.config = { entry_id: device.entry_id };
  page.selectedDevice = device;
  document.body.appendChild(page);
  mounted = page;
  await page.updateComplete;
  return page;
}

async function mountDevices(hass: HomeAssistant, repeaterUpdateId: string | null): Promise<Page> {
  vi.mocked(getManagedDevices).mockResolvedValue({
    repeaters: [
      {
        name: 'Test Repeater',
        pubkey_prefix: 'bbbbbbbbbb',
        update_interval: 300,
        connected: true,
        firmware_version: 'v1.16.0',
        firmware_update_entity_id: repeaterUpdateId,
        type: 'repeater',
      },
    ],
    clients: [
      {
        name: 'Client A',
        pubkey_prefix: 'cc11',
        update_interval: 300,
        connected: true,
        type: 'client',
        // A client never has an update entity, but even an id must not show a banner.
        firmware_update_entity_id: REPEATER_UPDATE,
      },
    ],
  } as never);
  const page = document.createElement('meshcore-devices-page') as unknown as Page;
  page.hass = hass;
  page.config = { entry_id: 'radio-a' };
  page.selectedDevice = radio();
  document.body.appendChild(page);
  mounted = page;
  await vi.waitFor(async () => {
    await page.updateComplete;
    expect(page.shadowRoot!.querySelector('.device-name')).toBeTruthy();
  });
  return page;
}

describe('Settings tab companion banner', () => {
  it('shows the versions and a safe release link when the update is on', async () => {
    const page = await mountSettings(makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on') }), radio());
    const el = banner(page)!;
    expect(el.textContent).toContain('Firmware 1.19.0 available');
    expect(el.textContent).toContain('companion radio');
    expect(el.textContent).toContain('Installed: 1.16.0');
    const link = el.querySelector('a')!;
    expect(link.getAttribute('href')).toMatch(/^https:\/\//);
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('shows the banner without a link when the URL is invalid', async () => {
    const hass = makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on', { release_url: 'javascript:alert(1)' }) });
    const page = await mountSettings(hass, radio());
    expect(banner(page)).toBeTruthy();
    expect(banner(page)!.querySelector('a')).toBeNull();
  });

  it('renders markup in attribute text as plain text', async () => {
    const hass = makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on', { latest_version: '<img src=x onerror=alert(1)>' }) });
    const page = await mountSettings(hass, radio());
    expect(banner(page)!.querySelector('img')).toBeNull();
    expect(banner(page)!.textContent).toContain('<img src=x');
  });

  it.each(['off', 'unavailable', 'unknown'])('shows nothing for state %s', async (state) => {
    const page = await mountSettings(makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, state) }), radio());
    expect(banner(page)).toBeNull();
  });

  it('shows nothing for a registry entry without a state, or without an entity id', async () => {
    expect(banner(await mountSettings(makeHass({}), radio()))).toBeNull();
    mounted?.remove();
    const none = await mountSettings(makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on') }), radio({ firmware_update_entity_id: null }));
    expect(banner(none)).toBeNull();
  });

  it('clears when the state flips to off after a rerender', async () => {
    const page = await mountSettings(makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on') }), radio());
    expect(banner(page)).toBeTruthy();
    page.hass = makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'off') });
    await page.updateComplete;
    expect(banner(page)).toBeNull();
  });
});

describe('Devices tab repeater banner', () => {
  // Two devices, so the rows start closed: the banner lives in the opened
  // card, and a closed row shows only the small Update marker.
  afterEach(() => localStorage.clear());

  async function openAllRows(page: Page): Promise<void> {
    const closed = page.shadowRoot!.querySelectorAll<HTMLButtonElement>('.row-toggle[aria-expanded="false"]');
    expect(closed.length).toBeGreaterThan(0);
    closed.forEach((b) => b.click());
    await page.updateComplete;
    expect(page.shadowRoot!.querySelector('.row-toggle[aria-expanded="false"]')).toBeNull();
  }

  function markers(page: Page): NodeListOf<Element> {
    return page.shadowRoot!.querySelectorAll('.update-marker');
  }

  it('shows the repeater banner and none for the client', async () => {
    const page = await mountDevices(makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on') }), REPEATER_UPDATE);
    await openAllRows(page);
    const banners = page.shadowRoot!.querySelectorAll('.fw-notice');
    expect(banners).toHaveLength(1);
    expect(banners[0].textContent).toContain('for this repeater');
    expect(banners[0].textContent).toContain('Firmware 1.19.0 available');
  });

  it('shows nothing for an older parent (no entity id) or a skipped version', async () => {
    const none = await mountDevices(makeHass({}), null);
    await openAllRows(none);
    expect(banner(none)).toBeNull();
    mounted?.remove();
    localStorage.clear();
    const skipped = await mountDevices(makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'off', { skipped_version: '1.19.0' }) }), REPEATER_UPDATE);
    await openAllRows(skipped);
    expect(banner(skipped)).toBeNull();
  });

  it('clears when the state flips to off after a rerender', async () => {
    const page = await mountDevices(makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on') }), REPEATER_UPDATE);
    await openAllRows(page);
    expect(banner(page)).toBeTruthy();
    page.hass = makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'off') });
    await page.updateComplete;
    expect(banner(page)).toBeNull();
  });

  it('marks only the closed repeater row, and the marker follows the live state', async () => {
    const page = await mountDevices(makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on') }), REPEATER_UPDATE);
    expect(banner(page)).toBeNull();
    expect(markers(page)).toHaveLength(1);
    expect(markers(page)[0].closest('.device-section')!.textContent).toContain('Test Repeater');
    expect(markers(page)[0].textContent).toContain('Update');

    page.hass = makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'off') });
    await page.updateComplete;
    expect(markers(page)).toHaveLength(0);

    page.hass = makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on') });
    await page.updateComplete;
    expect(markers(page)).toHaveLength(1);
    // Opening the row swaps the marker for the full notice.
    await openAllRows(page);
    expect(markers(page)).toHaveLength(0);
    expect(banner(page)).toBeTruthy();
  });
});

describe('Tab dots', () => {
  beforeEach(() => {
    vi.mocked(getDevices).mockResolvedValue([]);
    // A tab change mounts the Devices page, which loads its own list.
    vi.mocked(getManagedDevices).mockResolvedValue({ repeaters: [], clients: [] });
  });
  async function mountPanel(hass: HomeAssistant, devices: MeshCoreDevice[], selected = 'radio-a'): Promise<Page> {
    const panel = document.createElement('meshcore-chat-panel') as unknown as Page;
    panel._devices = devices;
    panel._selectedEntryId = selected;
    panel._loadingStarted = true;
    panel._loading = false;
    panel._config = { entry_id: selected };
    panel.hass = hass;
    document.body.appendChild(panel);
    mounted = panel;
    await panel.updateComplete;
    return panel;
  }
  const dots = (panel: HTMLElement) =>
    Array.from(panel.shadowRoot!.querySelectorAll('.tab-bar button'))
      .filter((b) => b.querySelector('.tab-dot'))
      .map((b) => b.textContent!.trim().replace(/\s+/g, ' '));

  it('lights Settings and Devices when both banners would show', async () => {
    const hass = makeHass({
      [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on'),
      [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on'),
    });
    expect(dots(await mountPanel(hass, [radio()]))).toEqual(['Devices', 'Settings']);
  });

  it('lights only the tab that has an update', async () => {
    const onlyRepeater = makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on') });
    expect(dots(await mountPanel(onlyRepeater, [radio()]))).toEqual(['Devices']);
    mounted?.remove();
    const onlyCompanion = makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on') });
    expect(dots(await mountPanel(onlyCompanion, [radio()]))).toEqual(['Settings']);
  });

  it('shows no dot for off, a missing state, or an older parent', async () => {
    const off = makeHass({
      [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'off'),
      [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'unavailable'),
    });
    expect(dots(await mountPanel(off, [radio()]))).toEqual([]);
    mounted?.remove();
    const older = radio({ firmware_update_entity_id: null, repeater_firmware_update_entity_ids: undefined });
    const on = makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on') });
    expect(dots(await mountPanel(on, [older]))).toEqual([]);
  });

  it('never lights a dot for a radio the tabs do not show', async () => {
    const other = radio({
      entry_id: 'radio-b',
      firmware_update_entity_id: OTHER_RADIO_UPDATE,
      repeater_firmware_update_entity_ids: [],
    });
    const hass = makeHass({ [OTHER_RADIO_UPDATE]: updateState(OTHER_RADIO_UPDATE, 'on') });
    expect(dots(await mountPanel(hass, [radio(), other], 'radio-a'))).toEqual([]);
    mounted?.remove();
    expect(dots(await mountPanel(hass, [radio(), other], 'radio-b'))).toEqual(['Settings']);
  });

  it('picks up a repeater tracked after the panel opened when the tab changes', async () => {
    const hass = makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on') });
    // Loaded before the repeater existed: no ids yet.
    const panel = await mountPanel(hass, [radio({ repeater_firmware_update_entity_ids: [] })]);
    expect(dots(panel)).toEqual([]);
    // The backend now knows the repeater's update entity.
    vi.mocked(getDevices).mockResolvedValueOnce([radio()]);
    panel._activeTab = 'devices';
    await vi.waitFor(async () => {
      await panel.updateComplete;
      expect(dots(panel)).toEqual(['Devices']);
    });
    expect(getDevices).toHaveBeenCalledTimes(1);
  });

  it('keeps the known ids when the refresh fails', async () => {
    const hass = makeHass({ [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on') });
    const panel = await mountPanel(hass, [radio()]);
    vi.mocked(getDevices).mockResolvedValueOnce([]); // getDevices returns [] on error
    panel._activeTab = 'devices';
    await vi.waitFor(() => expect(getDevices).toHaveBeenCalledTimes(1));
    await panel.updateComplete;
    expect(dots(panel)).toEqual(['Devices']);
  });

  it('clears the dot when the state flips to off after a rerender', async () => {
    const panel = await mountPanel(makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on') }), [radio()]);
    expect(dots(panel)).toEqual(['Settings']);
    panel.hass = makeHass({ [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'off') });
    await panel.updateComplete;
    expect(dots(panel)).toEqual([]);
  });

  describe('event subscriptions', () => {
    type Sub = { type: string; cb: (e: unknown) => void; unsub: ReturnType<typeof vi.fn>; settle: (ok?: boolean) => void };
    let subs: Sub[];
    const REGISTRY = 'entity_registry_updated';

    /** A hass whose subscribe calls stay pending until the test settles them. */
    function deferredHass(states: Record<string, unknown>, { autoSettle = true, rejectRegistry = false } = {}) {
      subs = [];
      const hass = makeHass(states);
      (hass.connection as unknown as { subscribeEvents: unknown }).subscribeEvents = (cb: (e: unknown) => void, type: string) =>
        new Promise<() => void>((resolve, reject) => {
          const unsub = vi.fn();
          const sub: Sub = {
            type, cb, unsub,
            settle: (ok = true) => (ok ? resolve(unsub) : reject(new Error('not allowed'))),
          };
          subs.push(sub);
          if (autoSettle) sub.settle(!(rejectRegistry && type === REGISTRY));
        });
      return hass;
    }
    const withIds = () => [radio({ firmware_update_entity_id: null, repeater_firmware_update_entity_ids: [] })];
    const states = () => ({
      [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on'),
      [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on'),
    });
    const tick = () => new Promise((r) => setTimeout(r, 0));

    it('keeps the notice and dots working when the registry subscription is rejected', async () => {
      const unhandled: unknown[] = [];
      const onUnhandled = (reason: unknown) => unhandled.push(reason);
      // The browser-style tsconfig has no Node types; the test runs on Node.
      const proc = (globalThis as unknown as {
        process: { on(e: string, f: (r: unknown) => void): void; off(e: string, f: (r: unknown) => void): void };
      }).process;
      proc.on('unhandledRejection', onUnhandled);
      try {
        const panel = await mountPanel(deferredHass(states(), { rejectRegistry: true }), [radio()]);
        await tick();
        await tick();
        expect(dots(panel)).toEqual(['Devices', 'Settings']);
        // The tab-change refresh is the fallback and still works.
        vi.mocked(getDevices).mockResolvedValue([radio()]);
        panel._activeTab = 'devices';
        await vi.waitFor(() => expect(getDevices).toHaveBeenCalledTimes(1));
        expect(unhandled).toEqual([]);
      } finally {
        proc.off('unhandledRejection', onUnhandled);
      }
    });

    it('unsubscribes everything and clears the pending refresh when the panel disconnects', async () => {
      const panel = await mountPanel(deferredHass(states()), withIds());
      await tick();
      expect(subs.map((s) => s.type)).toContain(REGISTRY);
      const registry = subs.find((s) => s.type === REGISTRY)!;
      registry.cb({ data: { action: 'create', entity_id: COMPANION_UPDATE } }); // starts the 500 ms wait
      panel.remove();
      expect(subs.length).toBeGreaterThanOrEqual(4);
      for (const s of subs) expect(s.unsub).toHaveBeenCalledTimes(1);
      await new Promise((r) => setTimeout(r, 700));
      expect(getDevices).not.toHaveBeenCalled();
    });

    it('subscribes again when the panel is reconnected', async () => {
      const panel = await mountPanel(deferredHass(states()), withIds());
      await tick();
      const first = subs.length;
      panel.remove();
      document.body.appendChild(panel);
      await tick();
      expect(subs.length).toBe(first * 2);
      vi.mocked(getDevices).mockResolvedValue([radio()]);
      const registrySubs = subs.filter((s) => s.type === REGISTRY);
      registrySubs[registrySubs.length - 1].cb({ data: { action: 'create', entity_id: COMPANION_UPDATE } });
      await vi.waitFor(() => expect(getDevices).toHaveBeenCalledTimes(1), { timeout: 3000 });
    });

    it('releases a subscription that resolves after the panel disconnected', async () => {
      const panel = await mountPanel(deferredHass(states(), { autoSettle: false }), withIds());
      panel.remove();
      for (const s of subs) s.settle(); // the handles arrive after teardown
      await tick();
      await tick();
      expect(subs.length).toBeGreaterThanOrEqual(4);
      for (const s of subs) expect(s.unsub).toHaveBeenCalledTimes(1);
    });

    it('releases a stale handle but keeps the current one after a reconnect', async () => {
      const panel = await mountPanel(deferredHass(states(), { autoSettle: false }), withIds());
      const stale = [...subs];
      panel.remove();
      document.body.appendChild(panel);
      const current = subs.filter((s) => !stale.includes(s));
      expect(current.length).toBe(stale.length);
      for (const s of [...stale, ...current]) s.settle();
      await tick();
      await tick();
      for (const s of stale) expect(s.unsub).toHaveBeenCalledTimes(1);
      for (const s of current) expect(s.unsub).not.toHaveBeenCalled();
      panel.remove();
      for (const s of current) expect(s.unsub).toHaveBeenCalledTimes(1);
    });
  });

  describe('when the parent creates an update entity after the panel loaded', () => {
    const created = (entityId: string, action = 'create') =>
      eventHandlers['entity_registry_updated']({ data: { action, entity_id: entityId } });
    const bothOn = () => makeHass({
      [COMPANION_UPDATE]: updateState(COMPANION_UPDATE, 'on'),
      [REPEATER_UPDATE]: updateState(REPEATER_UPDATE, 'on'),
    });
    const noIds = () => radio({ firmware_update_entity_id: null, repeater_firmware_update_entity_ids: [] });

    it('shows the dots without a tab change or reload', async () => {
      const panel = await mountPanel(bothOn(), [noIds()]);
      expect(dots(panel)).toEqual([]);
      vi.mocked(getDevices).mockResolvedValue([radio()]);
      created(COMPANION_UPDATE);
      await vi.waitFor(async () => {
        await panel.updateComplete;
        expect(dots(panel)).toEqual(['Devices', 'Settings']);
      }, { timeout: 3000 });
    });

    it('refreshes once for several entities created together', async () => {
      await mountPanel(bothOn(), [noIds()]);
      vi.mocked(getDevices).mockResolvedValue([radio()]);
      created(COMPANION_UPDATE);
      created(REPEATER_UPDATE);
      await vi.waitFor(() => expect(getDevices).toHaveBeenCalled(), { timeout: 3000 });
      await new Promise((r) => setTimeout(r, 700));
      expect(getDevices).toHaveBeenCalledTimes(1);
    });

    it('ignores other registry changes', async () => {
      await mountPanel(bothOn(), [noIds()]);
      created(COMPANION_UPDATE, 'update');
      created(COMPANION_UPDATE, 'remove');
      created('sensor.meshcore_battery');
      await new Promise((r) => setTimeout(r, 800));
      expect(getDevices).not.toHaveBeenCalled();
    });

    it('also refreshes an open Devices page so its banner appears', async () => {
      const repeater = (id: string | null) => ({
        repeaters: [{
          name: 'Test Repeater', pubkey_prefix: 'bbbbbbbbbb', update_interval: 300,
          connected: true, firmware_update_entity_id: id, type: 'repeater',
        }],
        clients: [],
      } as never);
      vi.mocked(getManagedDevices).mockResolvedValue(repeater(null));
      const panel = document.createElement('meshcore-chat-panel') as unknown as Page;
      panel._devices = [noIds()];
      panel._selectedEntryId = 'radio-a';
      panel._loadingStarted = true;
      panel._loading = false;
      panel._config = { entry_id: 'radio-a' };
      panel._activeTab = 'devices';
      panel.hass = bothOn();
      document.body.appendChild(panel);
      mounted = panel;
      const page = () => panel.shadowRoot!.querySelector('meshcore-devices-page') as unknown as Page;
      await vi.waitFor(() => expect(page().shadowRoot!.querySelector('.device-name')).toBeTruthy());
      expect(page().shadowRoot!.querySelector('.fw-notice')).toBeNull();

      vi.mocked(getDevices).mockResolvedValue([radio()]);
      vi.mocked(getManagedDevices).mockResolvedValue(repeater(REPEATER_UPDATE));
      created(REPEATER_UPDATE);
      await vi.waitFor(() => expect(page().shadowRoot!.querySelector('.fw-notice')).toBeTruthy(), { timeout: 3000 });
      // The refresh was quiet: the list never went back to the loading spinner.
      expect(page().shadowRoot!.querySelector('.device-name')).toBeTruthy();
    });
  });
});
