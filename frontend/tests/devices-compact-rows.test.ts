// @vitest-environment happy-dom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/api', async (original) => ({
  ...await original<typeof import('../src/api')>(),
  getManagedDevices: vi.fn(),
  getNeighbors: vi.fn(async () => []),
  getContacts: vi.fn(async () => []),
  executeRemote: vi.fn(async () => ({ success: true, response: 'ok', timestamp: '' })),
}));

vi.mock('../src/utils/classify-entity', async (original) => ({
  ...await original<typeof import('../src/utils/classify-entity')>(),
  loadMeshcoreEntityRegistry: vi.fn(async () => registry),
}));

import { executeRemote, getManagedDevices, getNeighbors } from '../src/api';
import type { EntityInfo } from '../src/utils/classify-entity';
import type { HomeAssistant, ManagedDevice } from '../src/types';
import '../src/pages/devices-page';

const ENTRY = 'radio-a';
const RPT = 'bbbbbbbbbb';
const CLI = 'cc11';
const RPT_KEY = `${ENTRY}_repeater_${RPT}`;
const CLI_KEY = `${ENTRY}_client_${CLI}`;
const GRAPH = 'meshcore-chat:message-activity';
const OPEN_KEY = 'meshcore-devices-open';
const HIDDEN_KEY = 'meshcore-hidden-sensors';

const entity = (entity_id: string, label: string, metricKey?: string): EntityInfo => ({
  entity_id, label, icon: '', colorScheme: 'neutral', sortOrder: 0,
  ...(metricKey ? { metricKey } : {}),
} as EntityInfo);

// The repeater's totals sensors; node-summary reads the graph from their
// `_rate` siblings in recorder statistics.
const RPT_ENTITIES = [
  entity(`sensor.meshcore_${RPT}_nb_sent_rpt`, 'Messages sent'),
  entity(`sensor.meshcore_${RPT}_sent_flood_rpt`, 'Sent flood'),
  entity(`sensor.meshcore_${RPT}_recv_flood_rpt`, 'Received flood'),
  entity(`sensor.meshcore_${RPT}_noise_floor_rpt`, 'Noise floor'),
  entity(`sensor.meshcore_${RPT}_uptime_rpt`, 'Uptime', 'uptime_hours'),
];
const SENT_FLOOD_RATE = `sensor.meshcore_${RPT}_sent_flood_rate_rpt`;

let registry: { deviceEntities: Record<string, EntityInfo[]>; meshcoreDeviceMap: Record<string, string> };

const repeater = (over: Partial<ManagedDevice> = {}): ManagedDevice => ({
  name: 'Hill Repeater', pubkey_prefix: RPT, update_interval: 300, connected: true,
  firmware_version: 'v1.16.0', status: 'online', type: 'repeater', ...over,
} as unknown as ManagedDevice);
const client = (): ManagedDevice => ({
  name: 'Car Client', pubkey_prefix: CLI, update_interval: 300, connected: true,
  status: 'online', type: 'client',
} as unknown as ManagedDevice);

type CallWS = ReturnType<typeof vi.fn>;
function makeHass(): HomeAssistant & { callWS: CallWS; callService: CallWS } {
  const now = Date.now();
  return {
    states: {
      [`sensor.meshcore_${RPT}_uptime_rpt`]: { entity_id: 'x', state: '30', attributes: { unit_of_measurement: 'h' } },
    },
    entities: {},
    callApi: async () => ({}) as never,
    callService: vi.fn(async () => {}),
    callWS: vi.fn(async (msg: { type: string; statistic_ids?: string[] }) => {
      if (msg.type === 'recorder/statistics_during_period') {
        const out: Record<string, unknown[]> = {};
        for (const id of msg.statistic_ids ?? []) {
          out[id] = [{ start: new Date(now - 3_600_000).toISOString(), mean: 1.5 }, { start: new Date(now).toISOString(), mean: 2 }];
        }
        return out;
      }
      return {};
    }),
    connection: { subscribeEvents: async () => () => {} },
  } as unknown as HomeAssistant & { callWS: CallWS; callService: CallWS };
}

type Page = HTMLElement & {
  hass?: HomeAssistant; config?: unknown; selectedDevice?: unknown; narrow?: boolean;
  updateComplete: Promise<boolean>;
};
let page: Page | undefined;
let hass: ReturnType<typeof makeHass>;

async function mount(devices: { repeaters: ManagedDevice[]; clients: ManagedDevice[] }, opts: { narrow?: boolean } = {}): Promise<Page> {
  vi.mocked(getManagedDevices).mockResolvedValue(devices as never);
  const el = document.createElement('meshcore-devices-page') as unknown as Page;
  el.hass = hass;
  el.config = { entry_id: ENTRY };
  el.selectedDevice = { entry_id: ENTRY };
  el.narrow = !!opts.narrow;
  document.body.appendChild(el);
  page = el;
  await vi.waitFor(async () => {
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.device-name')).toBeTruthy();
  });
  await el.updateComplete;
  return el;
}

const two = () => ({ repeaters: [repeater()], clients: [client()] });
const $ = (el: Page, sel: string) => el.shadowRoot!.querySelector<HTMLElement>(sel);
const $$ = (el: Page, sel: string) => Array.from(el.shadowRoot!.querySelectorAll<HTMLElement>(sel));
const section = (el: Page, name: string) =>
  $$(el, '.device-section').find((s) => s.querySelector('.device-name')!.textContent!.includes(name))!;
const toggle = (s: HTMLElement) => s.querySelector<HTMLButtonElement>('.row-toggle')!;
const summary = (s: HTMLElement) => s.querySelector('meshcore-node-summary') as (HTMLElement & { updateComplete: Promise<boolean> }) | null;

async function open(el: Page, name: string): Promise<HTMLElement> {
  const s = section(el, name);
  if (toggle(s).getAttribute('aria-expanded') !== 'true') toggle(s).click();
  await el.updateComplete;
  return section(el, name);
}

async function settle(el: Page): Promise<void> {
  await el.updateComplete;
  for (const s of $$(el, 'meshcore-node-summary')) await (s as unknown as { updateComplete: Promise<boolean> }).updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  await el.updateComplete;
}

function statsReadsFor(id: string): number {
  return hass.callWS.mock.calls.filter(([m]) => m.type === 'recorder/statistics_during_period'
    && (m.statistic_ids ?? []).includes(id)).length;
}

beforeEach(() => {
  localStorage.clear();
  hass = makeHass();
  registry = { deviceEntities: { dev1: RPT_ENTITIES }, meshcoreDeviceMap: { [RPT_KEY]: 'dev1' } };
  vi.clearAllMocks();
});

afterEach(() => {
  page?.remove();
  page = undefined;
  localStorage.clear();
});

describe('Compact device rows', () => {
  it('start closed and show only name, type and status', async () => {
    const el = await mount(two());
    for (const name of ['Hill Repeater', 'Car Client']) {
      const s = section(el, name);
      expect(toggle(s).getAttribute('aria-expanded')).toBe('false');
      expect(s.querySelector('.device-body')).toBeNull();
      expect(s.querySelector('meshcore-node-summary')).toBeNull();
      expect(s.querySelector('.actions-row')).toBeNull();
      expect(s.querySelector('.status-badge')!.textContent).toContain('Online');
      expect(s.textContent).not.toContain('Key:');
      expect(s.textContent).not.toContain('Firmware:');
    }
    expect(section(el, 'Hill Repeater').querySelector('.device-type')!.textContent).toBe('Repeater');
    expect(section(el, 'Car Client').querySelector('.device-type')!.textContent).toBe('Client');
  });

  it('open to the full card with details, summary and working actions, and close again', async () => {
    const el = await mount(two());
    const s = await open(el, 'Hill Repeater');
    const t = toggle(s);
    expect(t.tagName).toBe('BUTTON');
    expect(t.getAttribute('type')).toBe('button');
    expect(t.getAttribute('aria-expanded')).toBe('true');
    const body = s.querySelector('.device-body')!;
    expect(body.id).toBe(t.getAttribute('aria-controls'));
    expect(body.textContent).toContain('Firmware: v1.16.0');
    expect(body.textContent).toContain(`Key: ${RPT}`);
    expect(summary(s)).toBeTruthy();
    const buttons = Array.from(s.querySelectorAll<HTMLButtonElement>('.actions-row .action-btn'));
    expect(buttons.map((b) => b.textContent!.trim())).toEqual(['Flood Advert', 'Sync Clock']);
    buttons[0].click();
    expect(executeRemote).toHaveBeenCalledWith(hass, RPT, 'advert', ENTRY);
    // The other row stays closed: any number of rows can be open.
    expect(toggle(section(el, 'Car Client')).getAttribute('aria-expanded')).toBe('false');
    await open(el, 'Car Client');
    expect($$(el, '.device-body')).toHaveLength(2);

    toggle(section(el, 'Hill Repeater')).click();
    await el.updateComplete;
    expect(section(el, 'Hill Repeater').querySelector('.device-body')).toBeNull();
  });

  it('point aria-controls only at a card that is in the page', async () => {
    const el = await mount(two());
    const t = toggle(section(el, 'Hill Repeater'));
    expect(t.hasAttribute('aria-controls')).toBe(false);
    t.click();
    await el.updateComplete;
    const id = t.getAttribute('aria-controls')!;
    expect(el.shadowRoot!.getElementById(id)).toBe(section(el, 'Hill Repeater').querySelector('.device-body'));
    t.click();
    await el.updateComplete;
    expect(t.hasAttribute('aria-controls')).toBe(false);
  });

  it('toggle from a click on empty row space, but not from the gear or badge', async () => {
    const el = await mount(two());
    const row = () => section(el, 'Hill Repeater').querySelector<HTMLElement>('.device-row')!;
    const expanded = () => toggle(section(el, 'Hill Repeater')).getAttribute('aria-expanded');
    row().click();
    await el.updateComplete;
    expect(expanded()).toBe('true');
    row().querySelector<HTMLElement>('.header-controls')!.click();
    await el.updateComplete;
    expect(expanded()).toBe('false');
    row().querySelector<HTMLElement>('.status-badge')!.click();
    await el.updateComplete;
    expect(expanded()).toBe('false');
    row().querySelector<HTMLElement>('.settings-btn')!.click();
    await el.updateComplete;
    expect(expanded()).toBe('false');
    expect($(el, '[data-a11y="device-settings"]')).toBeTruthy();
    // The toggle itself still flips once per click (no double toggle).
    toggle(section(el, 'Hill Repeater')).click();
    await el.updateComplete;
    expect(expanded()).toBe('true');
  });

  it('remember open and closed rows per browser across a reload', async () => {
    let el = await mount(two());
    await open(el, 'Car Client');
    expect(JSON.parse(localStorage.getItem(OPEN_KEY)!)).toEqual({ [CLI_KEY]: true });
    el.remove();
    el = await mount(two());
    expect(toggle(section(el, 'Car Client')).getAttribute('aria-expanded')).toBe('true');
    expect(toggle(section(el, 'Hill Repeater')).getAttribute('aria-expanded')).toBe('false');
  });

  it('open a single device by default, and remember when it is closed', async () => {
    let el = await mount({ repeaters: [repeater()], clients: [] });
    expect(toggle(section(el, 'Hill Repeater')).getAttribute('aria-expanded')).toBe('true');
    expect(localStorage.getItem(OPEN_KEY)).toBeNull();
    toggle(section(el, 'Hill Repeater')).click();
    await el.updateComplete;
    expect(JSON.parse(localStorage.getItem(OPEN_KEY)!)).toEqual({ [RPT_KEY]: false });
    el.remove();
    el = await mount({ repeaters: [repeater()], clients: [] });
    expect(toggle(section(el, 'Hill Repeater')).getAttribute('aria-expanded')).toBe('false');
  });

  it('ignore a damaged stored value', async () => {
    localStorage.setItem(OPEN_KEY, '{"x": "yes", ');
    let el = await mount(two());
    expect($$(el, '.row-toggle[aria-expanded="false"]')).toHaveLength(2);
    el.remove();
    // Well-formed JSON with the wrong value types is ignored key by key.
    localStorage.setItem(OPEN_KEY, JSON.stringify({ [RPT_KEY]: 'yes', [CLI_KEY]: true }));
    el = await mount(two());
    expect(toggle(section(el, 'Hill Repeater')).getAttribute('aria-expanded')).toBe('false');
    expect(toggle(section(el, 'Car Client')).getAttribute('aria-expanded')).toBe('true');
  });

  it('put the gear on the row on a wide screen', async () => {
    const el = await mount(two());
    const s = section(el, 'Hill Repeater');
    expect(s.querySelector('.device-row .settings-btn')).toBeTruthy();
    expect(s.querySelector('.status-badge')!.textContent).toContain('Online · 1d 6h');
    await open(el, 'Hill Repeater');
    expect(section(el, 'Hill Repeater').querySelector('.device-body .settings-btn')).toBeNull();
  });

  it('put the gear inside the card on a phone, and keep the row to the name and a short badge', async () => {
    const el = await mount(two(), { narrow: true });
    let s = section(el, 'Hill Repeater');
    expect(s.querySelector('.settings-btn')).toBeNull();
    expect(s.querySelector('.status-badge')!.textContent!.trim()).toBe('Online');
    // The icon shows the type; the word is kept for screen readers only.
    expect(s.querySelector('.device-type')).toBeNull();
    expect(s.querySelector('.row-toggle .visually-hidden')!.textContent).toBe('Repeater');
    s = await open(el, 'Hill Repeater');
    expect(s.querySelector('.device-row .settings-btn')).toBeNull();
    expect(s.querySelector('.device-type')).toBeNull();
    const gear = s.querySelector<HTMLButtonElement>('.device-body .settings-btn')!;
    // The uptime moves from the badge into the opened card.
    expect(s.querySelector('.status-badge')!.textContent!.trim()).toBe('Online');
    expect(s.querySelector('.device-meta')!.textContent).toContain('Uptime: 1d 6h');
    gear.click();
    await el.updateComplete;
    expect($(el, '[data-a11y="device-settings"]')).toBeTruthy();
  });

  // happy-dom does no layout (every box measures 0), so these check the
  // rules that size the row; the rendered widths were measured in headless
  // Chrome at 320, 360 and 375 px.
  it('keep a minimum width for the name, and let the badge give way first', async () => {
    const css = (customElements.get('meshcore-devices-page') as unknown as { styles: Array<{ cssText: string }> })
      .styles.map((s) => s.cssText).join('\n');
    const rule = (sel: string) => {
      const m = css.match(new RegExp(`(^|[}\\s])${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{([^}]*)\\}`));
      return m ? m[2] : '';
    };
    const px = (decls: string, prop: string) => Number((decls.match(new RegExp(`(^|[;\\s])${prop}:\\s*(\\d+)px`)) ?? [])[2] ?? 0);
    const name = rule('.row-toggle .device-name');
    // A zero width keeps a long name from widening the toggle's minimum.
    expect(name).toMatch(/(^|[;\s])width:\s*0[;\s]/);
    expect(name).toMatch(/max-width:\s*max-content/);
    expect(px(rule('.phone .row-toggle .device-name'), 'min-width')).toBeGreaterThanOrEqual(72);
    // The toggle must not be allowed to shrink below its content.
    expect(rule('.row-toggle')).not.toMatch(/min-width:\s*0/);
    expect(rule('.header-controls .status-badge')).toMatch(/flex-shrink:\s*1/);
    expect(rule('.header-controls')).toMatch(/min-width:\s*0/);
  });

  it('keep the 16px above the action buttons when a card has no sensors', async () => {
    // The buttons' top margin must stay 16px so it merges with the 16px
    // below the details line, as before the spacing fix.
    const pages = ['meshcore-devices-page', 'meshcore-settings-page'];
    await import('../src/pages/settings-page');
    for (const tag of pages) {
      const css = (customElements.get(tag) as unknown as { styles: Array<{ cssText: string }> })
        .styles.map((s) => s.cssText).join('\n');
      const row = css.match(/\.actions-row\s*\{([^}]*)\}/)![1];
      expect(row, tag).toMatch(/margin:\s*16px 0 -6px -6px/);
      expect(css, tag).toMatch(/\.actions-row > \*\s*\{\s*margin:\s*0 0 6px 6px/);
    }
    // Same for the spam filter's add row, whose 12px merges with the hint above.
    await import('../src/components/spam-filter-card');
    const spam = String((customElements.get('meshcore-spam-filter-card') as unknown as { styles: { cssText: string } }).styles.cssText
      ?? (customElements.get('meshcore-spam-filter-card') as unknown as { styles: Array<{ cssText: string }> }).styles.map((s) => s.cssText).join('\n'));
    expect(spam.match(/\.add-row\s*\{([^}]*)\}/)![1]).toMatch(/margin:\s*12px 0 -8px -8px/);
  });

  it('use the phone layout when the window is phone-width', async () => {
    const mm = vi.spyOn(window, 'matchMedia').mockImplementation((q: string) => ({
      matches: q === '(max-width: 870px)', media: q, onchange: null,
      addEventListener: () => {}, removeEventListener: () => {},
      addListener: () => {}, removeListener: () => {}, dispatchEvent: () => false,
    }) as unknown as MediaQueryList);
    try {
      const el = await mount(two());
      expect(section(el, 'Hill Repeater').querySelector('.settings-btn')).toBeNull();
    } finally {
      mm.mockRestore();
    }
  });
});

describe('Neighbors in compact rows', () => {
  const withNeighbors = () => ({ repeaters: [repeater({ neighbors_enabled: true })], clients: [client()] });

  it('load none for a closed row, load on opening, and refresh after a removal', async () => {
    vi.mocked(getNeighbors).mockResolvedValue([
      { pubkey_prefix: 'dd0011223344', name: 'Peak', snr: 6, last_seen: new Date().toISOString() },
    ] as never);
    const el = await mount(withNeighbors());
    await settle(el);
    expect(getNeighbors).not.toHaveBeenCalled();

    await open(el, 'Hill Repeater');
    await settle(el);
    expect(getNeighbors).toHaveBeenCalledTimes(1);
    expect(section(el, 'Hill Repeater').querySelector('.neighbor-table')!.textContent).toContain('Peak');

    hass.callWS.mockImplementationOnce(async () => ({ entities_removed: 2 }));
    await (el as unknown as { _executeRemoveNeighbor: (r: string, n: string, name: string) => Promise<void> })
      ._executeRemoveNeighbor(RPT, 'dd0011223344', 'Peak');
    expect(hass.callWS).toHaveBeenCalledWith(expect.objectContaining({ type: 'meshcore_chat/remove_neighbor' }));
    expect(getNeighbors).toHaveBeenCalledTimes(2);
  });
});

describe('Hiding the message activity graph', () => {
  async function openRepeaterWithGraph(): Promise<{ el: Page; s: HTMLElement }> {
    const el = await mount(two());
    await open(el, 'Hill Repeater');
    await settle(el);
    const s = section(el, 'Hill Repeater');
    await vi.waitFor(() => expect(summary(s)!.shadowRoot!.querySelector('meshcore-message-rate-chart')).toBeTruthy());
    return { el, s };
  }
  const graph = (s: HTMLElement) => summary(s)!.shadowRoot!.querySelector('meshcore-message-rate-chart');
  const activity = (s: HTMLElement) => summary(s)!.shadowRoot!.querySelector<HTMLElement>('.activity-chart')!;
  const stored = () => JSON.parse(localStorage.getItem(HIDDEN_KEY) || '{}');

  async function hideByRightClick(el: Page, s: HTMLElement): Promise<void> {
    activity(s).dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, composed: true, cancelable: true }));
    await el.updateComplete;
    const action = $(el, '[data-a11y="tile-context"] .modal-action')!;
    expect(action.textContent).toContain('Hide Graph');
    action.click();
    await settle(el);
  }

  async function openHiddenList(el: Page, s: HTMLElement): Promise<void> {
    s.querySelector<HTMLButtonElement>('.settings-btn')!.click();
    await el.updateComplete;
    $$(el, '[data-a11y="device-settings"] .modal-action')
      .find((b) => b.textContent!.includes('View Hidden Sensors'))!.click();
    await el.updateComplete;
  }

  it('hides on right-click, keeps hidden after a reload, and changes nothing in Home Assistant', async () => {
    let { el, s } = await openRepeaterWithGraph();
    await hideByRightClick(el, s);
    s = section(el, 'Hill Repeater');
    expect(graph(s)).toBeNull();
    expect(stored()).toEqual({ [RPT_KEY]: [GRAPH] });
    // The graph is not a sensor: no "(1 hidden)" on the sensor list.
    expect(summary(s)!.shadowRoot!.textContent).not.toContain('hidden)');

    el.remove();
    hass.callWS.mockClear();
    el = await mount(two());
    await open(el, 'Hill Repeater');
    await settle(el);
    s = section(el, 'Hill Repeater');
    expect(summary(s)).toBeTruthy();
    expect(graph(s)).toBeNull();
    expect(statsReadsFor(SENT_FLOOD_RATE)).toBe(0);
    // Presentation only: no service call and no write command.
    expect(hass.callService).not.toHaveBeenCalled();
    const types = hass.callWS.mock.calls.map(([m]) => m.type);
    expect(types.every((t: string) => t === 'recorder/statistics_during_period')).toBe(true);
  });

  it('comes back from the hidden list with a fresh statistics read and no reload', async () => {
    let { el, s } = await openRepeaterWithGraph();
    await hideByRightClick(el, s);
    const before = statsReadsFor(SENT_FLOOD_RATE);
    await openHiddenList(el, section(el, 'Hill Repeater'));
    const item = $$(el, '[data-a11y="hidden-sensors"] .hidden-sensor-item')[0];
    expect(item.textContent).toContain('Message activity graph');
    expect(item.textContent).not.toContain(GRAPH);
    item.querySelector<HTMLButtonElement>('.unhide-btn')!.click();
    await settle(el);
    s = section(el, 'Hill Repeater');
    await vi.waitFor(() => expect(graph(s)).toBeTruthy());
    expect(statsReadsFor(SENT_FLOOD_RATE)).toBe(before + 1);
    expect(stored()).toEqual({});
  });

  it('comes back with Unhide All, together with hidden sensors', async () => {
    localStorage.setItem(HIDDEN_KEY, JSON.stringify({ [RPT_KEY]: [GRAPH, `sensor.meshcore_${RPT}_noise_floor_rpt`] }));
    const el = await mount(two());
    await open(el, 'Hill Repeater');
    await settle(el);
    let s = section(el, 'Hill Repeater');
    expect(graph(s)).toBeNull();
    expect(summary(s)!.shadowRoot!.textContent).toContain('(1 hidden)');
    await openHiddenList(el, s);
    $(el, '[data-a11y="hidden-sensors"] .modal-footer .action-btn')!.click();
    await settle(el);
    s = section(el, 'Hill Repeater');
    await vi.waitFor(() => expect(graph(s)).toBeTruthy());
    expect(stored()).toEqual({});
  });

  it('hides from the gear menu, offered for repeaters only', async () => {
    const el = await mount(two());
    await open(el, 'Car Client');
    section(el, 'Car Client').querySelector<HTMLButtonElement>('.settings-btn')!.click();
    await el.updateComplete;
    expect($(el, '[data-a11y="device-settings"]')!.textContent).not.toContain('Hide Message Activity Graph');
    $(el, '[data-a11y="device-settings"] .modal-close')!.click();
    await el.updateComplete;

    section(el, 'Hill Repeater').querySelector<HTMLButtonElement>('.settings-btn')!.click();
    await el.updateComplete;
    $$(el, '[data-a11y="device-settings"] .modal-action')
      .find((b) => b.textContent!.includes('Hide Message Activity Graph'))!.click();
    await el.updateComplete;
    expect(stored()).toEqual({ [RPT_KEY]: [GRAPH] });
    expect($(el, '[data-a11y="device-settings"]')).toBeNull();
  });

  it('opens the Hide Graph window on a long press, and not on a short tap', async () => {
    const { el, s } = await openRepeaterWithGraph();
    const press = (type: string) => activity(s).dispatchEvent(new PointerEvent(type, {
      bubbles: true, composed: true, button: 0, clientX: 40, clientY: 40, pointerType: 'touch',
    }));
    press('pointerdown');
    await new Promise((r) => setTimeout(r, 150));
    press('pointerup');
    await new Promise((r) => setTimeout(r, 500));
    await el.updateComplete;
    expect($(el, '[data-a11y="tile-context"]')).toBeNull();

    press('pointerdown');
    await new Promise((r) => setTimeout(r, 600));
    await el.updateComplete;
    const action = $(el, '[data-a11y="tile-context"] .modal-action')!;
    expect(action.textContent).toContain('Hide Graph');
    press('pointerup');
  });

  it('closes the chart tooltip when the window opens, and stops iOS text selection', async () => {
    const { el, s } = await openRepeaterWithGraph();
    const chart = graph(s) as unknown as { _hoverIndex: number | null; updateComplete: Promise<boolean> };
    chart._hoverIndex = 0;
    await chart.updateComplete;
    activity(s).dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, composed: true, cancelable: true }));
    await el.updateComplete;
    expect($(el, '[data-a11y="tile-context"]')).toBeTruthy();
    expect(chart._hoverIndex).toBeNull();
    const css = String((customElements.get('meshcore-node-summary') as unknown as { styles: { cssText: string } }).styles.cssText);
    expect(css).toMatch(/\.activity-chart\s*\{[^}]*-webkit-touch-callout:\s*none[^}]*-webkit-user-select:\s*none/);
  });

  it('is not offered for a client', async () => {
    registry = { deviceEntities: { dev2: RPT_ENTITIES }, meshcoreDeviceMap: { [CLI_KEY]: 'dev2' } };
    const el = await mount(two());
    await open(el, 'Car Client');
    await settle(el);
    const s = section(el, 'Car Client');
    await vi.waitFor(() => expect(summary(s)!.shadowRoot!.querySelector('meshcore-message-rate-chart')).toBeTruthy());
    expect(summary(s)!.shadowRoot!.querySelector('.activity-chart')).toBeNull();
  });
});
