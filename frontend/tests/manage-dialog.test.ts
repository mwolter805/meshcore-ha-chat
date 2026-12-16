// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Channel, Contact, HomeAssistant } from '../src/types';

// Spy functions backing the mocked Home Assistant WebSocket API calls
const mockGetContacts = vi.fn<() => Promise<Contact[]>>();
const mockGetChannels = vi.fn<() => Promise<Channel[]>>();
const mockGetDeviceConfig = vi.fn(async () => ({ max_channels: 4 }));
const mockGetFloodScopes = vi.fn(async () => ({ scopes: [], global: true }));
const mockAddContact = vi.fn(async () => ({ success: true }));
const mockRemoveContact = vi.fn(async () => ({ success: true }));
const mockRemoveChannel = vi.fn(async () => ({ success: true }));

// Intercept API calls made by ManageDialog and its child ChannelDialog
vi.mock('../src/api', () => ({
  getContacts: () => mockGetContacts(),
  getChannels: () => mockGetChannels(),
  getDeviceConfig: () => mockGetDeviceConfig(),
  getFloodScopes: () => mockGetFloodScopes(),
  addContact: () => mockAddContact(),
  removeContact: () => mockRemoveContact(),
  removeChannel: () => mockRemoveChannel(),
}));

// Register the <meshcore-manage-dialog> custom element after mocks are in place
import '../src/components/manage-dialog';

/**
 * Build a minimal Contact fixture with sensible defaults (client type 1, added to node).
 */
function makeContact(
  prefix: string,
  name: string,
  options: { type?: number; added?: boolean } = {},
): Contact {
  return {
    public_key: prefix.padEnd(64, '0'),
    pubkey_prefix: prefix,
    adv_name: name,
    type: options.type ?? 1,
    added_to_node: options.added ?? true,
  } as unknown as Contact;
}

/**
 * Build a minimal Channel fixture with optional flood scope.
 */
function makeChannel(idx: number, name: string, scope = ''): Channel {
  return {
    channel_idx: idx,
    name,
    scope,
  } as unknown as Channel;
}

// Typed handle for setting Lit properties and awaiting renders on the mounted element
type DialogEl = HTMLElement & {
  hass?: HomeAssistant;
  entryId?: string;
  initialTab?: 'contacts' | 'channels';
  updateComplete: Promise<unknown>;
};

describe('ManageDialog full component tests', () => {
  // Reset spy call counts and restore empty default API responses before each test
  beforeEach(() => {
    vi.clearAllMocks();
    mockGetContacts.mockResolvedValue([]);
    mockGetChannels.mockResolvedValue([]);
    mockGetDeviceConfig.mockResolvedValue({ max_channels: 4 });
  });

  // Clean up mounted custom elements from the DOM between tests
  afterEach(() => {
    document.body.innerHTML = '';
  });

  /**
   * Mount a <meshcore-manage-dialog> element with stubbed API responses
   * and wait for both its initial render and async _loadData() pass to settle.
   */
  async function mountDialog(
    options: {
      contacts?: Contact[];
      channels?: Channel[];
      initialTab?: 'contacts' | 'channels';
      maxChannels?: number;
    } = {},
  ): Promise<DialogEl> {
    mockGetContacts.mockResolvedValue(options.contacts ?? []);
    mockGetChannels.mockResolvedValue(options.channels ?? []);
    mockGetDeviceConfig.mockResolvedValue({ max_channels: options.maxChannels ?? 4 });

    const el = document.createElement('meshcore-manage-dialog') as DialogEl;
    el.hass = {} as HomeAssistant;
    el.entryId = 'entry-1';
    if (options.initialTab) {
      el.initialTab = options.initialTab;
    }

    document.body.appendChild(el);
    await el.updateComplete;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    return el;
  }

  // Return the visible contact names currently rendered in the list
  const getRenderedContactNames = (el: DialogEl) =>
    Array.from(el.shadowRoot!.querySelectorAll('.contact-name')).map((n) =>
      n.textContent?.trim(),
    );

  // Return all filter chips for a given .filter-bar row (0 = Show category, 1 = Node type)
  const getFilterChips = (el: DialogEl, barIndex: number) =>
    Array.from(
      el.shadowRoot!.querySelectorAll('.filter-bar')[barIndex].querySelectorAll<HTMLButtonElement>(
        '.filter-chip',
      ),
    );

  describe('Dialog lifecycle & tab navigation', () => {
    it('defaults to Contacts tab, respects initialTab="channels", and resets filters on tab switch', async () => {
      const el = await mountDialog({
        contacts: [makeContact('111111aaaaaa', 'Alice')],
        channels: [makeChannel(0, 'Public')],
        initialTab: 'channels',
      });

      // Verify initialTab="channels" opens directly on the Channels tab
      const tabBtns = Array.from(
        el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.tab-bar button'),
      );
      expect(tabBtns[1].classList.contains('active')).toBe(true);
      expect(el.shadowRoot!.querySelector('.channel-name')?.textContent?.trim()).toBe('Public');

      // Switch to Contacts and enter a search query
      tabBtns[0].click();
      await el.updateComplete;
      const searchInput = el.shadowRoot!.querySelector<HTMLInputElement>('.search-bar input')!;
      searchInput.value = 'Ali';
      searchInput.dispatchEvent(new Event('input'));
      await el.updateComplete;
      expect(searchInput.value).toBe('Ali');

      // Switch to Channels and back to Contacts -> search query should be cleared
      tabBtns[1].click();
      await el.updateComplete;
      tabBtns[0].click();
      await el.updateComplete;

      expect(el.shadowRoot!.querySelector<HTMLInputElement>('.search-bar input')!.value).toBe('');
    });

    it('dispatches manage-closed when clicking the close button', async () => {
      const el = await mountDialog();
      const closedSpy = vi.fn();
      el.addEventListener('manage-closed', closedSpy);

      // Clicking the header '✕' button should notify the parent host to unmount the dialog
      el.shadowRoot!.querySelector<HTMLButtonElement>('.close-btn')!.click();
      expect(closedSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('Contacts tab: sorting, search, add & remove', () => {
    it('sorts added contacts before discovered contacts alphabetically and filters by search query', async () => {
      const el = await mountDialog({
        contacts: [
          makeContact('333333cccccc', 'Zebra Discovered', { added: false }),
          makeContact('222222bbbbbb', 'Beta Added', { added: true }),
          makeContact('444444dddddd', 'Alpha Discovered', { added: false }),
          makeContact('111111aaaaaa', 'Alpha Added', { added: true }),
        ],
      });

      // Added contacts appear first (A–Z), followed by discovered contacts (A–Z)
      expect(getRenderedContactNames(el)).toEqual([
        'Alpha Added',
        'Beta Added',
        'Alpha Discovered',
        'Zebra Discovered',
      ]);

      // Free-text search matches against pubkey_prefix as well as adv_name
      const searchInput = el.shadowRoot!.querySelector<HTMLInputElement>('.search-bar input')!;
      searchInput.value = '333333';
      searchInput.dispatchEvent(new Event('input'));
      await el.updateComplete;

      expect(getRenderedContactNames(el)).toEqual(['Zebra Discovered']);

      // When a search query filters out all items, display the filtered empty state
      searchInput.value = 'nonexistent';
      searchInput.dispatchEvent(new Event('input'));
      await el.updateComplete;

      expect(el.shadowRoot!.querySelector('.empty-text')?.textContent?.trim()).toBe(
        'No contacts match',
      );
    });

    it('adds a discovered contact and dispatches contacts-changed', async () => {
      const discovered = makeContact('222222bbbbbb', 'Hill Repeater', { type: 2, added: false });
      const el = await mountDialog({ contacts: [discovered] });

      const changedSpy = vi.fn();
      el.addEventListener('contacts-changed', changedSpy);

      // Return the updated contact list once addContact succeeds
      mockGetContacts.mockResolvedValue([{ ...discovered, added_to_node: true } as Contact]);

      // Click "+ Add" and wait for the async addContact + getContacts refresh
      el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn.add')!.click();
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;

      expect(mockAddContact).toHaveBeenCalledTimes(1);
      expect(changedSpy).toHaveBeenCalledTimes(1);
      expect(el.shadowRoot!.querySelector('.badge')?.textContent).toContain('Added');
    });

    it('requires inline confirmation before removing an added contact and allows cancelling', async () => {
      const added = makeContact('111111aaaaaa', 'Alice', { added: true });
      const el = await mountDialog({ contacts: [added] });

      const changedSpy = vi.fn();
      el.addEventListener('contacts-changed', changedSpy);

      // Clicking "Remove" reveals inline Yes/No buttons without calling the API yet
      el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn.remove')!.click();
      await el.updateComplete;
      expect(mockRemoveContact).not.toHaveBeenCalled();

      // Clicking "No" dismisses the confirmation prompt without modifying contacts
      el.shadowRoot!.querySelector<HTMLButtonElement>('.confirm-btn.no')!.click();
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector('.confirm-inline')).toBeNull();

      // Confirming with "Yes" triggers removeContact, refreshes the list, and notifies the host
      mockGetContacts.mockResolvedValue([]);
      el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn.remove')!.click();
      await el.updateComplete;
      el.shadowRoot!.querySelector<HTMLButtonElement>('.confirm-btn.yes')!.click();
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;

      expect(mockRemoveContact).toHaveBeenCalledTimes(1);
      expect(changedSpy).toHaveBeenCalledTimes(1);
      expect(el.shadowRoot!.querySelector('.empty-text')?.textContent?.trim()).toBe(
        'No contacts discovered',
      );
    });
  });

  describe('Contacts tab: category & type filters', () => {
    it('groups type 0 and type 1 as Clients, colors type 0 avatars, and handles out-of-bounds types (e.g. 5) safely', async () => {
      const el = await mountDialog({
        contacts: [
          makeContact('000000aaaaaa', 'Zero Client', { type: 0, added: true }),
          makeContact('111111aaaaaa', 'One Client', { type: 1, added: true }),
          makeContact('222222bbbbbb', 'Hill Repeater', { type: 2, added: true }),
          makeContact('555555eeeeee', 'Unknown Type 5', { type: 5, added: true }),
        ],
      });

      // The "All" category chip counts every contact regardless of type (including out-of-bounds type 5)
      const showChips = getFilterChips(el, 0);
      expect(showChips[0].textContent?.replace(/\s+/g, ' ').trim()).toBe('All (4)');

      // Firmware type 0 and type 1 combine under Clients (2), while unknown type 5 is skipped without throwing
      const typeChips = getFilterChips(el, 1);
      expect(typeChips.map((b) => b.textContent?.replace(/\s+/g, ' ').trim())).toEqual([
        'Clients (2)',
        'Repeaters (1)',
      ]);

      // Verify type 0 contacts still receive the .client avatar styling
      const zeroAvatar = Array.from(el.shadowRoot!.querySelectorAll('.contact-item'))
        .find((item) => item.querySelector('.contact-name')?.textContent?.trim() === 'Zero Client')
        ?.querySelector('.contact-avatar');
      expect(zeroAvatar?.classList.contains('client')).toBe(true);

      // Filtering by Clients includes both type 0 and type 1 contacts (sorted alphabetically)
      typeChips[0].click();
      await el.updateComplete;
      expect(getRenderedContactNames(el)).toEqual(['One Client', 'Zero Client']);
    });

    it('clears the active type filter when switching to a category with 0 contacts of that type', async () => {
      const el = await mountDialog({
        contacts: [
          makeContact('111111aaaaaa', 'Added Client', { type: 1, added: true }),
          makeContact('222222bbbbbb', 'Discovered Repeater', { type: 2, added: false }),
        ],
      });

      // Select "Repeaters" while viewing "All"
      getFilterChips(el, 1).find((b) => b.textContent?.includes('Repeaters'))!.click();
      await el.updateComplete;
      expect(getRenderedContactNames(el)).toEqual(['Discovered Repeater']);

      // Switch Show category to "Added" (which has 0 repeaters) -> _typeFilter resets automatically
      getFilterChips(el, 0).find((b) => b.textContent?.includes('Added'))!.click();
      await el.updateComplete;
      expect(getRenderedContactNames(el)).toEqual(['Added Client']);
    });

    it('clears the active type filter when adding the last discovered contact of that type', async () => {
      const addedClient = makeContact('111111aaaaaa', 'Added Client', { type: 1, added: true });
      const discoveredRepeater = makeContact('222222bbbbbb', 'Discovered Repeater', {
        type: 2,
        added: false,
      });

      const el = await mountDialog({ contacts: [addedClient, discoveredRepeater] });

      // Narrow down to Show: Discovered -> Type: Repeaters
      getFilterChips(el, 0).find((b) => b.textContent?.includes('Discovered'))!.click();
      await el.updateComplete;
      getFilterChips(el, 1).find((b) => b.textContent?.includes('Repeaters'))!.click();
      await el.updateComplete;
      expect(getRenderedContactNames(el)).toEqual(['Discovered Repeater']);

      // Return the updated contact list once the discovered repeater is added to the node
      mockGetContacts.mockResolvedValue([
        addedClient,
        { ...discoveredRepeater, added_to_node: true } as Contact,
      ]);

      // Add the repeater -> Discovered now has 0 repeaters, so _typeFilter resets to null
      el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn.add')!.click();
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;

      expect(getFilterChips(el, 1)).toEqual([]);
      expect(getRenderedContactNames(el)).toEqual([]);
      expect(el.shadowRoot!.querySelector('.empty-text')?.textContent?.trim()).toBe(
        'No contacts match',
      );
    });

    it('clears the active type filter when removing the last added contact of that type', async () => {
      const addedClient = makeContact('111111aaaaaa', '📻', { type: 1, added: true });
      const addedRepeater = makeContact('222222bbbbbb', 'Added Repeater', {
        type: 2,
        added: true,
      });

      const el = await mountDialog({ contacts: [addedClient, addedRepeater] });

      // Narrow down to Show: Added -> Type: Repeaters
      getFilterChips(el, 0).find((b) => b.textContent?.includes('Added'))!.click();
      await el.updateComplete;
      getFilterChips(el, 1).find((b) => b.textContent?.includes('Repeaters'))!.click();
      await el.updateComplete;
      expect(getRenderedContactNames(el)).toEqual(['Added Repeater']);

      // Return the updated contact list once the repeater is removed from the node
      mockGetContacts.mockResolvedValue([
        addedClient,
        { ...addedRepeater, added_to_node: false } as Contact,
      ]);

      // Confirm removal -> Added now has 0 repeaters, so _typeFilter resets and Added Client appears
      el.shadowRoot!.querySelector<HTMLButtonElement>('.action-btn.remove')!.click();
      await el.updateComplete;
      el.shadowRoot!.querySelector<HTMLButtonElement>('.confirm-btn.yes')!.click();
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;

      expect(getRenderedContactNames(el)).toEqual(['📻']);
      expect(
        getFilterChips(el, 1).find((b) => b.textContent?.includes('Repeaters')),
      ).toBeUndefined();
    });

    it('renders type filter chips in canonical order regardless of contact input order', async () => {
      // Pass contacts in reverse type order (sensor -> room_server -> repeater -> client)
      const el = await mountDialog({
        contacts: [
          makeContact('444444dddddd', 'Weather Sensor', { type: 4, added: true }),
          makeContact('333333cccccc', 'Town Hall Room', { type: 3, added: true }),
          makeContact('222222bbbbbb', 'Hill Repeater', { type: 2, added: true }),
          makeContact('111111aaaaaa', 'Alice', { type: 1, added: true }),
        ],
      });

      const typeChips = getFilterChips(el, 1);
      expect(typeChips.map((b) => b.textContent?.replace(/\s+/g, ' ').trim())).toEqual([
        'Clients (1)',
        'Repeaters (1)',
        'Room Servers (1)',
        'Sensors (1)',
      ]);
    });
  });

  describe('Channels tab: list, add/edit modal & removal', () => {
    it('renders channels with scope, opens channel-dialog with unused indices, and handles channel-saved', async () => {
      const el = await mountDialog({
        initialTab: 'channels',
        maxChannels: 4,
        channels: [makeChannel(0, 'Public'), makeChannel(2, 'Local', 'region-1')],
      });

      // Verify channel index and optional flood scope metadata formatting
      const idxTexts = Array.from(el.shadowRoot!.querySelectorAll('.channel-idx')).map((n) =>
        n.textContent?.trim(),
      );
      expect(idxTexts).toEqual(['Index 0', 'Index 2 · scope: region-1']);

      // Clicking "+ Add Channel" opens <meshcore-channel-dialog> with unused slot indices [1, 3]
      el.shadowRoot!.querySelector<HTMLButtonElement>('.add-channel-btn')!.click();
      await el.updateComplete;

      const channelDialog = el.shadowRoot!.querySelector('meshcore-channel-dialog') as HTMLElement & {
        open: boolean;
        editMode: boolean;
        availableIndices: number[];
      };
      expect(channelDialog).not.toBeNull();
      expect(channelDialog.open).toBe(true);
      expect(channelDialog.editMode).toBe(false);
      expect(channelDialog.availableIndices).toEqual([1, 3]);

      // Saving a channel closes the sub-dialog, reloads channels, and notifies the parent host
      const changedSpy = vi.fn();
      el.addEventListener('channels-changed', changedSpy);
      mockGetChannels.mockResolvedValue([
        makeChannel(0, 'Public'),
        makeChannel(1, 'Emergency'),
        makeChannel(2, 'Local', 'region-1'),
      ]);

      channelDialog.dispatchEvent(new CustomEvent('channel-saved'));
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;

      expect(changedSpy).toHaveBeenCalledTimes(1);
      expect(el.shadowRoot!.querySelector('meshcore-channel-dialog')).toBeNull();
      expect(el.shadowRoot!.querySelectorAll('.channel-item')).toHaveLength(3);
    });

    it('opens channel-dialog in editMode when clicking Edit and removes a channel after confirmation', async () => {
      const el = await mountDialog({
        initialTab: 'channels',
        channels: [makeChannel(1, 'Alerts', 'north')],
      });

      // Clicking "Edit" opens <meshcore-channel-dialog> pre-populated with the channel's current fields
      const editBtn = el.shadowRoot!.querySelector<HTMLButtonElement>(
        '.channel-actions .action-btn:not(.remove)',
      )!;
      editBtn.click();
      await el.updateComplete;

      const channelDialog = el.shadowRoot!.querySelector('meshcore-channel-dialog') as HTMLElement & {
        editMode: boolean;
        initialChannelIdx: number;
        initialChannelName: string;
        initialScope: string;
      };
      expect(channelDialog.editMode).toBe(true);
      expect(channelDialog.initialChannelIdx).toBe(1);
      expect(channelDialog.initialChannelName).toBe('Alerts');
      expect(channelDialog.initialScope).toBe('north');

      // Dismissing the sub-dialog unmounts it without modifying the channel list
      channelDialog.dispatchEvent(new CustomEvent('close'));
      await el.updateComplete;
      expect(el.shadowRoot!.querySelector('meshcore-channel-dialog')).toBeNull();

      // Removing a channel requires inline confirmation and notifies the host on completion
      const changedSpy = vi.fn();
      el.addEventListener('channels-changed', changedSpy);
      mockGetChannels.mockResolvedValue([]);

      el.shadowRoot!.querySelector<HTMLButtonElement>('.channel-actions .action-btn.remove')!.click();
      await el.updateComplete;
      el.shadowRoot!.querySelector<HTMLButtonElement>('.confirm-btn.yes')!.click();
      await new Promise((r) => setTimeout(r, 0));
      await el.updateComplete;

      expect(mockRemoveChannel).toHaveBeenCalledTimes(1);
      expect(changedSpy).toHaveBeenCalledTimes(1);
      expect(el.shadowRoot!.querySelector('.empty-text')?.textContent?.trim()).toBe(
        'No channels configured',
      );
    });
  });
});

