// @vitest-environment happy-dom

import { beforeEach, describe, expect, it, vi } from 'vitest';

import '../src/components/node-detail-dialog';
import '../src/pages/nodes-page';
import type { Contact, HomeAssistant, HassEvent } from '../src/types';

const KEY = 'd15c0ffee001' + '1'.repeat(52);

type Reply = (msg: Record<string, unknown>) => unknown;

function makeHass(isAdmin: boolean, reply: Reply = () => ({})): HomeAssistant & { callWS: ReturnType<typeof vi.fn> } {
  return {
    states: {},
    entities: {},
    user: { is_admin: isAdmin },
    callApi: async () => ({}) as never,
    callService: async () => {},
    callWS: vi.fn(async (msg: Record<string, unknown>) => {
      if (msg.type === 'meshcore_chat/get_contacts_paginated') {
        return { contacts: [], total: 0, counts: { clients: 0, repeaters: 0, room_servers: 0, sensors: 0 } };
      }
      if (msg.type === 'meshcore_chat/get_node_counts') return { all: 0, added: 0, discovered: 0 };
      return reply(msg);
    }),
    connection: {
      subscribeEvents: async (_cb: (event: HassEvent) => void, _t: string): Promise<() => void> => () => {},
    },
  } as unknown as HomeAssistant & { callWS: ReturnType<typeof vi.fn> };
}

function node(added: boolean, type = 2): Contact {
  return {
    public_key: KEY,
    pubkey_prefix: KEY.slice(0, 12),
    adv_name: 'Far Repeater',
    type,
    added_to_node: added,
    last_advert: 0,
    adv_lat: 0,
    adv_lon: 0,
  } as unknown as Contact;
}

type Dialog = HTMLElement & {
  hass?: HomeAssistant;
  node?: Contact;
  open: boolean;
  pendingAction: string | null;
  removeError: string;
  updateComplete: Promise<boolean>;
};

async function dialog(isAdmin: boolean, added: boolean, type = 2): Promise<Dialog> {
  const el = document.createElement('meshcore-node-detail-dialog') as Dialog;
  el.hass = makeHass(isAdmin);
  el.node = node(added, type);
  el.open = true;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

function buttons(el: HTMLElement): HTMLButtonElement[] {
  return [...(el.shadowRoot?.querySelectorAll('button') ?? [])] as HTMLButtonElement[];
}

function button(el: HTMLElement, label: string): HTMLButtonElement | undefined {
  return buttons(el).find((b) => b.textContent?.trim() === label);
}

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('node details window: Remove from discovered list', () => {
  it('shows the row only to an administrator, and only for a discovered node', async () => {
    expect(button(await dialog(true, false), 'Remove from discovered list')).toBeTruthy();
    expect(button(await dialog(false, false), 'Remove from discovered list')).toBeUndefined();
    expect(button(await dialog(true, true), 'Remove from discovered list')).toBeUndefined();
  });

  it('puts the row at the bottom of the window', async () => {
    const el = await dialog(true, false);
    const sections = [...(el.shadowRoot?.querySelectorAll('.dialog-content .section') ?? [])];
    expect(sections[sections.length - 1].classList.contains('remove-row')).toBe(true);
  });

  it('asks with the approved wording, and Cancel goes back', async () => {
    const el = await dialog(true, false);
    button(el, 'Remove from discovered list')!.click();
    await el.updateComplete;
    const text = el.shadowRoot?.querySelector('.confirm-section')?.textContent?.replace(/\s+/g, ' ');
    expect(text).toContain('Remove from the discovered list?');
    expect(text).toContain("It comes back if your radio hears it again. Your radio's contact list is not changed.");
    expect(button(el, 'Yes, remove')).toBeTruthy();
    button(el, 'Cancel')!.click();
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.confirm-section')).toBeNull();
    expect(button(el, 'Remove from discovered list')).toBeTruthy();
  });

  it('Yes, remove sends the request and keeps the window open', async () => {
    const el = await dialog(true, false);
    const fired = vi.fn();
    el.addEventListener('node-remove-discovered', fired);
    button(el, 'Remove from discovered list')!.click();
    await el.updateComplete;
    button(el, 'Yes, remove')!.click();
    await el.updateComplete;
    expect(fired).toHaveBeenCalledTimes(1);
    expect(el.open).toBe(true);
  });

  it('shows Removing… while pending and the reason when it failed', async () => {
    const el = await dialog(true, false);
    el.pendingAction = 'remove-discovered';
    await el.updateComplete;
    expect(button(el, 'Removing…')?.disabled).toBe(true);
    el.pendingAction = null;
    el.removeError = 'This node is an added contact. Remove it as a contact instead.';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('[role="alert"]')?.textContent).toBe(el.removeError);
  });

  it('hides Add Contact and Remove Contact from a user who is not an administrator', async () => {
    expect(button(await dialog(false, false), 'Add Contact')).toBeUndefined();
    expect(button(await dialog(false, true), 'Remove Contact')).toBeUndefined();
    expect(button(await dialog(true, false), 'Add Contact')).toBeTruthy();
    expect(button(await dialog(true, true), 'Remove Contact')).toBeTruthy();
  });
});

type Page = HTMLElement & {
  hass?: HomeAssistant;
  config?: { entry_id: string };
  updateComplete: Promise<boolean>;
  _openNodeDetail: (n: Contact) => void;
  _removeDiscovered: () => Promise<void>;
  _nodeDetailDialogOpen: boolean;
  _removeError: string;
};

async function page(isAdmin: boolean, reply?: Reply): Promise<Page & { hass: ReturnType<typeof makeHass> }> {
  const el = document.createElement('meshcore-nodes-page') as unknown as Page;
  el.hass = makeHass(isAdmin, reply);
  el.config = { entry_id: 'radio_a' };
  document.body.appendChild(el);
  await el.updateComplete;
  return el as Page & { hass: ReturnType<typeof makeHass> };
}

function innerDialog(el: HTMLElement): Dialog {
  return el.shadowRoot!.querySelector('meshcore-node-detail-dialog') as Dialog;
}

function removeCalls(hass: ReturnType<typeof makeHass>) {
  return hass.callWS.mock.calls
    .map((c) => c[0] as Record<string, unknown>)
    .filter((m) => m.type === 'meshcore_chat/remove_discovered_contact');
}

describe('Nodes tab: removing a discovered node', () => {
  it('sends the radio the node was listed under, even after a radio switch', async () => {
    const el = await page(true, () => ({ removed: true }));
    el._openNodeDetail(node(false));
    el.config = { entry_id: 'radio_b' };
    await el.updateComplete;
    await el._removeDiscovered();
    expect(removeCalls(el.hass)).toEqual([
      { type: 'meshcore_chat/remove_discovered_contact', entry_id: 'radio_a', public_key: KEY },
    ]);
    expect(el._nodeDetailDialogOpen).toBe(false);
    await el.updateComplete;
    expect(innerDialog(el).pendingAction).toBeNull();
  });

  it('keeps the window open and shows the reason when the server refuses', async () => {
    const el = await page(true, () => {
      throw { code: 'is_added', message: 'This node is an added contact, not a discovered one' };
    });
    el._openNodeDetail(node(false));
    await el._removeDiscovered();
    await el.updateComplete;
    expect(el._nodeDetailDialogOpen).toBe(true);
    expect(innerDialog(el).pendingAction).toBeNull();
    expect(el._removeError).toBe('This node is an added contact. Remove it as a contact instead.');
    const shown = el.shadowRoot
      ?.querySelector('meshcore-node-detail-dialog')
      ?.shadowRoot?.querySelector('[role="alert"]')?.textContent;
    expect(shown).toBe(el._removeError);
  });

  it('keeps a request and its result on the node it was for when another node is opened', async () => {
    let refuse!: (reason: unknown) => void;
    const el = await page(true, () => new Promise((_resolve, reject) => { refuse = reject; }));
    el._openNodeDetail(node(false));
    const pending = el._removeDiscovered();
    await el.updateComplete;
    expect(innerDialog(el).pendingAction).toBe('remove-discovered');

    // Close the window while it says "Removing…", then open another node.
    el._nodeDetailDialogOpen = false;
    const other = { ...node(false), public_key: 'b'.repeat(64), pubkey_prefix: 'bbbbbbbbbbbb', adv_name: 'Other' } as Contact;
    el._openNodeDetail(other);
    await el.updateComplete;
    expect(innerDialog(el).pendingAction).toBeNull();

    refuse({ code: 'command_failed', message: 'late failure' });
    await pending;
    await el.updateComplete;
    expect(el._nodeDetailDialogOpen).toBe(true);
    expect(el._removeError).toBe('');
    expect(innerDialog(el).shadowRoot?.querySelector('[role="alert"]')).toBeNull();
  });

  it('shows Clear Stale to administrators only', async () => {
    const label = (el: HTMLElement) =>
      [...(el.shadowRoot?.querySelectorAll('button') ?? [])].some((b) => b.textContent?.trim() === 'Clear Stale');
    expect(label(await page(true))).toBe(true);
    expect(label(await page(false))).toBe(false);
  });
});
