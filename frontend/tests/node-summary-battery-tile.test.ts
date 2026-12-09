// @vitest-environment happy-dom

// The battery tile on the Devices and Settings pages. From meshcore-ha 3.0.6 a
// mains-powered node reports its battery sensors as `unknown`; the tile is then
// omitted, as the panel header does. `unavailable` (radio disconnected) keeps
// the tile with "—%". Older parents report 0 and still draw the tile.

import { afterEach, describe, expect, it } from 'vitest';

import '../src/components/node-summary';
import { classifyEntity, type EntityInfo } from '../src/utils/classify-entity';
import type { NodeSummaryDevice } from '../src/components/node-summary';
import type { HomeAssistant } from '../src/types';

const NODE = 'meshcore_a1b2c3_';
const SUFFIX = '_node';
const BATTERY = `sensor.${NODE}battery_percentage${SUFFIX}`;
const VOLTAGE = `sensor.${NODE}battery_voltage${SUFFIX}`;

function makeHass(states: Record<string, string>): HomeAssistant {
  const out: Record<string, unknown> = {};
  for (const [id, state] of Object.entries(states)) {
    out[id] = {
      entity_id: id,
      state,
      attributes: {},
      last_updated: new Date().toISOString(),
    };
  }
  return {
    states: out,
    entities: {},
    callApi: async () => ({}) as never,
    callService: async () => {},
    callWS: async () => ({}) as never,
    connection: { subscribeEvents: async () => () => {} },
  } as unknown as HomeAssistant;
}

type Card = HTMLElement & {
  hass?: HomeAssistant;
  device?: NodeSummaryDevice;
  entities?: EntityInfo[];
  updateComplete: Promise<boolean>;
};

const LAYOUTS: Array<[string, NodeSummaryDevice]> = [
  ['repeater', {
    type: 'repeater', name: 'Hill', pubkey_prefix: 'a1b2c3', update_interval: 3600, connected: true,
  }],
  ['client', {
    type: 'client', name: 'Hill', pubkey_prefix: 'a1b2c3', update_interval: 3600, connected: true,
  }],
  ['companion', {
    type: 'companion', name: 'Hill', pubkey_prefix: 'a1b2c3', connected: true, entry_id: 'e',
  }],
];

async function mount(device: NodeSummaryDevice, battery: string | null): Promise<Card> {
  const states: Record<string, string> = {};
  const entities: EntityInfo[] = [];
  if (battery !== null) {
    states[BATTERY] = battery;
    states[VOLTAGE] = battery === 'unknown' || battery === 'unavailable' ? battery : '4.1';
    for (const [id, name] of [[BATTERY, 'Battery Percentage'], [VOLTAGE, 'Battery Voltage']]) {
      const info = classifyEntity({ entity_id: id, original_name: name });
      if (info) entities.push(info);
    }
  }
  const el = document.createElement('meshcore-node-summary') as Card;
  el.hass = makeHass(states);
  el.device = device;
  el.entities = entities;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

function batteryHeads(el: Card): string[] {
  const heads = el.shadowRoot?.querySelectorAll('.hero-tile-head') ?? [];
  return Array.from(heads)
    .map((h) => (h.textContent ?? '').trim())
    .filter((t) => t.startsWith('Battery'));
}

describe.each(LAYOUTS)('battery tile — %s layout', (_name, device) => {
  let el: Card;
  afterEach(() => el.remove());

  it('draws the tile with the percentage when the sensor reports a value', async () => {
    el = await mount(device, '82');
    expect(batteryHeads(el)).toHaveLength(1);
    expect(el.shadowRoot?.querySelector('.hero-tile .primary')?.textContent).toContain('82');
  });

  it('hides the tile when the sensor reads unknown (mains node on 3.0.6)', async () => {
    el = await mount(device, 'unknown');
    expect(batteryHeads(el)).toHaveLength(0);
  });

  it('keeps the tile with "—%" when the sensor reads unavailable', async () => {
    el = await mount(device, 'unavailable');
    expect(batteryHeads(el)).toHaveLength(1);
    expect(el.shadowRoot?.querySelector('.hero-tile .primary')?.textContent).toContain('—');
  });

  it('still draws a 0% tile for the 0 an older parent reports', async () => {
    el = await mount(device, '0');
    expect(batteryHeads(el)).toHaveLength(1);
  });

  it('draws no tile when the node has no battery sensor', async () => {
    el = await mount(device, null);
    expect(batteryHeads(el)).toHaveLength(0);
  });
});
