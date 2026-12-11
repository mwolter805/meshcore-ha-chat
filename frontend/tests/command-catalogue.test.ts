// @vitest-environment happy-dom

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../src/api', () => ({
  executeLocal: vi.fn(),
  executeRemote: vi.fn(),
}));

import '../src/components/command-dialog';
import { executeLocal, executeRemote } from '../src/api';
import { LOCAL_COMMANDS } from '../src/commands/local-commands';
import { REMOTE_COMMANDS } from '../src/commands/remote-commands';
import { CONTACT_FLAG_BITS } from '../src/firmware-vocabulary';
import type { CommandDef, HomeAssistant } from '../src/types';

const byName = (list: CommandDef[], name: string): CommandDef | undefined =>
  list.find((c) => c.name === name);

/** Categories in the order the dialog shows them (first appearance). */
const categoryOrder = (list: CommandDef[]): string[] => {
  const seen: string[] = [];
  for (const c of list) if (!seen.includes(c.category)) seen.push(c.category);
  return seen;
};

describe('remote command list', () => {
  it('has unique names and marks every entry remote-only', () => {
    const names = REMOTE_COMMANDS.map((c) => c.name);
    expect(new Set(names).size).toBe(names.length);
    expect(REMOTE_COMMANDS.every((c) => c.remoteOnly === true)).toBe(true);
  });

  it.each([
    ['get cad', 'Radio Settings'],
    ['set cad', 'Radio Settings'],
    ['get radio.fem.rxgain', 'Radio Settings'],
    ['set radio.fem.rxgain', 'Radio Settings'],
    ['get radio.fem.txgain', 'Radio Settings'],
    ['set radio.fem.txgain', 'Radio Settings'],
    ['room.post', 'Room Server'],
    ['power', 'Device Info'],
    ['get advert.loc', 'Location'],
    ['set advert.loc', 'Location'],
    ['get ro.password', 'Advanced'],
    ['set ro.password', 'Advanced'],
    ['gps', 'GPS'],
    ['gps on', 'GPS'],
    ['gps off', 'GPS'],
    ['gps sync', 'GPS'],
    ['gps setloc', 'GPS'],
    ['gps fix', 'GPS'],
    ['gps once', 'GPS'],
    ['gps once -s', 'GPS'],
    ['gps period', 'GPS'],
    ['gps firstfix', 'GPS'],
    ['gps fix_stats', 'GPS'],
    ['gps diag', 'GPS'],
  ])('offers %s under %s', (name, category) => {
    expect(byName(REMOTE_COMMANDS, name)?.category).toBe(category);
  });

  it('adds the Room Server and GPS groups after Regions without moving the others', () => {
    expect(categoryOrder(REMOTE_COMMANDS)).toEqual([
      'Device Management',
      'Device Info',
      'Radio Settings',
      'Location',
      'Network',
      'Advanced',
      'Regions',
      'Room Server',
      'GPS',
    ]);
  });

  it('leaves out commands only special builds have, and the replaced gps advert', () => {
    const names = REMOTE_COMMANDS.map((c) => c.name);
    expect(names.filter((n) => /extra\.sf|^gps (guard|fence|ref|advert)/.test(n))).toEqual([]);
  });

  it('keeps every optional value last, because an untouched one is left out of the command', () => {
    for (const cmd of REMOTE_COMMANDS) {
      const params = cmd.params ?? [];
      const firstOptional = params.findIndex((p) => !p.required);
      if (firstOptional === -1) continue;
      expect(params.slice(firstOptional).every((p) => !p.required), cmd.name).toBe(true);
    }
  });

  it('sends tempradio values as one comma-separated value', () => {
    const params = byName(REMOTE_COMMANDS, 'tempradio')?.params ?? [];
    expect(params).toHaveLength(1);
    expect(params[0].type).toBe('string');
    expect(params[0].description).toContain('freq,bw,sf,cr,mins');
  });

  it('bounds set agc.reset.interval to what the firmware stores', () => {
    const val = byName(REMOTE_COMMANDS, 'set agc.reset.interval')?.params?.[0];
    expect([val?.min, val?.max]).toEqual([0, 1020]);
  });
});

describe('local command list', () => {
  // meshcore-ha's execute_command refuses these for everyone.
  const PARENT_DENIED = [
    'request_factory_reset',
    'confirm_factory_reset',
    'import_private_key',
    'send_raw_packet',
    'send_raw_data',
  ];

  it('has unique names that the backend accepts as library method names', () => {
    const names = LOCAL_COMMANDS.map((c) => c.name);
    expect(new Set(names).size).toBe(names.length);
    const invalid = names.filter((n) => !/^[A-Za-z][A-Za-z0-9_]*$/.test(n));
    expect(invalid).toEqual([]);
  });

  it('offers no command the parent integration refuses', () => {
    expect(LOCAL_COMMANDS.filter((c) => PARENT_DENIED.includes(c.name)).map((c) => c.name)).toEqual([]);
  });

  it('no longer offers the entries that could never run', () => {
    const names = LOCAL_COMMANDS.map((c) => c.name);
    for (const gone of ['poweroff', 'set_radio.rxgain', 'set_flood_max', 'import_private_key']) {
      expect(names).not.toContain(gone);
    }
  });

  it('offers run_cli_command with one required text value and a warning', () => {
    const cmd = byName(LOCAL_COMMANDS, 'run_cli_command');
    expect(cmd?.dangerous).toBe(true);
    expect(cmd?.params?.map((p) => [p.name, p.type, p.required])).toEqual([['cmd', 'string', true]]);
  });

  it('picks contact flags from a named list, with a warning', () => {
    const cmd = byName(LOCAL_COMMANDS, 'change_contact_flags');
    expect(cmd?.dangerous).toBe(true);
    const flags = cmd?.params?.find((p) => p.name === 'flags');
    expect(flags?.type).toBe('bitmask');
    expect(flags?.bits).toBe(CONTACT_FLAG_BITS);
  });

  it('offers only the location policies a companion has: none and share', () => {
    // A companion knows only 0 (no position) and 1 (share position); it treats
    // any other value as 1. The repeater-only "prefs" mode does not exist here.
    const cmd = byName(LOCAL_COMMANDS, 'set_advert_loc_policy');
    const policy = cmd?.params?.find((p) => p.name === 'advert_loc_policy');
    expect(policy?.selectOptions?.map((o) => o.value)).toEqual([0, 1]);
  });

  it('gives a firmware version wherever run_cli_command names gps as an example', () => {
    // A companion answers gps commands only from v1.19.0, while run_cli_command
    // itself needs only v1.18.0.
    const text = byName(LOCAL_COMMANDS, 'run_cli_command')?.description ?? '';
    for (const m of text.matchAll(/\bgps\b/g)) {
      expect(text.slice(m.index, m.index + 20)).toMatch(/^gps[^,;]*\(v1\.19\.0\+\)/);
    }
  });
});

// ── Commands the dialog actually sends ──────────────────────────────────

interface DialogEl extends HTMLElement {
  hass?: HomeAssistant;
  open: boolean;
  isLocal: boolean;
  targetPrefix?: string;
  entryId?: string;
  updateComplete: Promise<boolean>;
  _executeCommand(): Promise<void>;
}

describe('command dialog sends', () => {
  let el: DialogEl;

  beforeEach(() => {
    vi.mocked(executeRemote).mockReset().mockResolvedValue({ response: 'OK', success: true, timestamp: '' });
    vi.mocked(executeLocal).mockReset().mockResolvedValue({ response: 'OK', success: true, timestamp: '' });
    el = document.createElement('meshcore-command-dialog') as unknown as DialogEl;
    el.hass = {
      states: {},
      entities: {},
      connection: { subscribeEvents: () => Promise.resolve(() => {}) },
    } as unknown as HomeAssistant;
    el.targetPrefix = 'rpt1deadbeef';
    el.entryId = 'radio-a';
    document.body.appendChild(el);
  });

  afterEach(() => {
    el.remove();
  });

  async function open(isLocal: boolean) {
    el.isLocal = isLocal;
    el.open = true;
    await el.updateComplete;
  }

  async function choose(name: string) {
    const select = el.shadowRoot!.querySelector('select.command-select') as HTMLSelectElement;
    select.value = name;
    select.dispatchEvent(new Event('change'));
    await el.updateComplete;
  }

  async function type(index: number, text: string) {
    const inputs = el.shadowRoot!.querySelectorAll('.command-params input.form-input');
    const input = inputs[index] as HTMLInputElement;
    input.value = text;
    input.dispatchEvent(new Event('input'));
    await el.updateComplete;
  }

  async function tick(label: string) {
    const toggles = Array.from(el.shadowRoot!.querySelectorAll('.command-params label.form-toggle'));
    const toggle = toggles.find((t) => t.textContent?.trim() === label);
    const box = toggle!.querySelector('input') as HTMLInputElement;
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    await el.updateComplete;
  }

  it('tempradio with commas between its values', async () => {
    await open(false);
    await choose('tempradio');
    await type(0, '906.875,250,11,5,30');
    await el._executeCommand();
    expect(executeRemote).toHaveBeenCalledWith(el.hass, 'rpt1deadbeef', 'tempradio 906.875,250,11,5,30', 'radio-a');
  });

  it('set ro.password with no value when the field is left empty, which clears it', async () => {
    await open(false);
    await choose('set ro.password');
    await el._executeCommand();
    expect(executeRemote).toHaveBeenCalledWith(el.hass, 'rpt1deadbeef', 'set ro.password', 'radio-a');
  });

  it('gps period as a read when empty and as a set with a value', async () => {
    await open(false);
    await choose('gps period');
    await el._executeCommand();
    await type(0, '30m');
    await el._executeCommand();
    expect(vi.mocked(executeRemote).mock.calls.map((c) => c[2])).toEqual(['gps period', 'gps period 30m']);
  });

  it('values in the command order even when typed out of order', async () => {
    await open(false);
    await choose('region put');
    await type(1, 'socal');
    await type(0, 'sandiego');
    await el._executeCommand();
    expect(executeRemote).toHaveBeenCalledWith(el.hass, 'rpt1deadbeef', 'region put sandiego socal', 'radio-a');
  });

  it('run_cli_command with the typed text as cmd', async () => {
    await open(true);
    await choose('run_cli_command');
    await type(0, 'get radio');
    await el._executeCommand();
    expect(executeLocal).toHaveBeenCalledWith(el.hass, 'run_cli_command', { cmd: 'get radio' }, 'radio-a');
  });

  it('change_contact_flags with the ticked flags added together', async () => {
    await open(true);
    await choose('change_contact_flags');
    await type(0, 'a6ec829f');
    await tick('Favourite');
    await tick('Allow remote CLI (v1.18.0+)');
    await el._executeCommand();
    expect(executeLocal).toHaveBeenCalledWith(
      el.hass,
      'change_contact_flags',
      { contact: 'a6ec829f', flags: 0x11 },
      'radio-a',
    );
  });

  it('change_contact_flags with the shown Value 0 when nothing is ticked', async () => {
    await open(true);
    await choose('change_contact_flags');
    await type(0, 'a6ec829f');
    expect(el.shadowRoot!.textContent).toContain('Value: 0');
    await el._executeCommand();
    expect(executeLocal).toHaveBeenCalledWith(
      el.hass,
      'change_contact_flags',
      { contact: 'a6ec829f', flags: 0 },
      'radio-a',
    );
  });

  it('set_autoadd_config with the shown Value 0 when nothing is ticked', async () => {
    await open(true);
    await choose('set_autoadd_config');
    await el._executeCommand();
    expect(executeLocal).toHaveBeenCalledWith(el.hass, 'set_autoadd_config', { flag: 0 }, 'radio-a');
  });
});
