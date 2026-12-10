import type { ReactiveController, ReactiveControllerHost } from 'lit';

/**
 * This browser's own Chat settings, shown in the Settings tab's Chat card.
 *
 * Each setting is saved per browser in `localStorage`, so each browser and
 * the phone app keep their own choice. A missing, unknown or unreadable
 * saved value gives the setting's default.
 */

/**
 * Keeps a Lit element's view of one saved setting current: reads it when
 * the element is created and again whenever it changes on this page or in
 * another tab, then asks the element to re-render.
 */
class BrowserSettingController<T> implements ReactiveController {
  private _host: ReactiveControllerHost;
  private _value: T;
  private _read: () => T;
  private _write: (value: T) => void;
  private _storageKey: string;
  private _changedEvent: string;

  constructor(
    host: ReactiveControllerHost,
    setting: { read: () => T; write: (value: T) => void; storageKey: string; changedEvent: string },
  ) {
    this._host = host;
    this._read = setting.read;
    this._write = setting.write;
    this._storageKey = setting.storageKey;
    this._changedEvent = setting.changedEvent;
    this._value = this._read();
    host.addController(this);
  }

  get value(): T {
    return this._value;
  }

  set(value: T): void {
    this._write(value);
  }

  hostConnected(): void {
    this._reload();
    window.addEventListener('storage', this._onStorage);
    window.addEventListener(this._changedEvent, this._reload);
  }

  hostDisconnected(): void {
    window.removeEventListener('storage', this._onStorage);
    window.removeEventListener(this._changedEvent, this._reload);
  }

  private _onStorage = (e: StorageEvent): void => {
    // `key` is null when another tab cleared all of storage.
    if (e.key === null || e.key === this._storageKey) this._reload();
  };

  private _reload = (): void => {
    const next = this._read();
    if (next !== this._value) {
      this._value = next;
      this._host.requestUpdate();
    }
  };
}

function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Save a value and tell every open view on this page. Other tabs learn of
 * it through the browser's own `storage` event. */
function writeStored(key: string, value: string, changedEvent: string, what: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch (err) {
    console.warn(`Failed to save the ${what} setting:`, err);
  }
  window.dispatchEvent(new CustomEvent(changedEvent));
}

// ─── Chat order ──────────────────────────────────────────────────────

/**
 * The "Chat order" setting: how conversations are ordered within the
 * channel group and the direct-message group of the conversation list.
 *
 * - `recent` (the default): most recent activity first.
 * - `fixed`: the order the radio reports (the order before 0.4.0).
 */
export const CHAT_ORDER = {
  RECENT: 'recent',
  FIXED: 'fixed',
} as const;

export type ChatOrder = (typeof CHAT_ORDER)[keyof typeof CHAT_ORDER];

export const DEFAULT_CHAT_ORDER: ChatOrder = CHAT_ORDER.RECENT;

export const CHAT_ORDER_STORAGE_KEY = 'meshcore-chat-order';

/** Fired on `window` after this page changes the setting. */
export const CHAT_ORDER_CHANGED_EVENT = 'meshcore-chat-order-changed';

/** Labels for the Settings page, in display order. */
export const CHAT_ORDER_OPTIONS: ReadonlyArray<{ value: ChatOrder; label: string }> = [
  { value: CHAT_ORDER.RECENT, label: 'Latest activity' },
  { value: CHAT_ORDER.FIXED, label: 'Fixed order' },
];

function isChatOrder(value: unknown): value is ChatOrder {
  return value === CHAT_ORDER.RECENT || value === CHAT_ORDER.FIXED;
}

/** Read the saved order. */
export function readChatOrder(): ChatOrder {
  const stored = readStored(CHAT_ORDER_STORAGE_KEY);
  return isChatOrder(stored) ? stored : DEFAULT_CHAT_ORDER;
}

/** Save the order and tell every open view on this page. */
export function writeChatOrder(order: ChatOrder): void {
  writeStored(CHAT_ORDER_STORAGE_KEY, order, CHAT_ORDER_CHANGED_EVENT, 'chat order');
}

export class ChatOrderController extends BrowserSettingController<ChatOrder> {
  constructor(host: ReactiveControllerHost) {
    super(host, {
      read: readChatOrder,
      write: writeChatOrder,
      storageKey: CHAT_ORDER_STORAGE_KEY,
      changedEvent: CHAT_ORDER_CHANGED_EVENT,
    });
  }
}

// ─── Message time ────────────────────────────────────────────────────

/**
 * The "Message time" setting: how the time on each message's line is shown.
 *
 * - `relative` (the default, "Time since"): "now", "5m", "2h", then the
 *   month and day.
 * - `clock` ("Clock time"): the hour and minute for today's messages, and
 *   the date with the hour and minute for older ones.
 */
export const MESSAGE_TIME = {
  SINCE: 'relative',
  CLOCK: 'clock',
} as const;

export type MessageTime = (typeof MESSAGE_TIME)[keyof typeof MESSAGE_TIME];

export const DEFAULT_MESSAGE_TIME: MessageTime = MESSAGE_TIME.SINCE;

export const MESSAGE_TIME_STORAGE_KEY = 'meshcore-chat-message-time';

/** Fired on `window` after this page changes the setting. */
export const MESSAGE_TIME_CHANGED_EVENT = 'meshcore-chat-message-time-changed';

/** Labels for the Settings page, in display order. */
export const MESSAGE_TIME_OPTIONS: ReadonlyArray<{ value: MessageTime; label: string }> = [
  { value: MESSAGE_TIME.SINCE, label: 'Time since' },
  { value: MESSAGE_TIME.CLOCK, label: 'Clock time' },
];

function isMessageTime(value: unknown): value is MessageTime {
  return value === MESSAGE_TIME.SINCE || value === MESSAGE_TIME.CLOCK;
}

/** Read the saved message time. */
export function readMessageTime(): MessageTime {
  const stored = readStored(MESSAGE_TIME_STORAGE_KEY);
  return isMessageTime(stored) ? stored : DEFAULT_MESSAGE_TIME;
}

/** Save the message time and tell every open view on this page. */
export function writeMessageTime(value: MessageTime): void {
  writeStored(MESSAGE_TIME_STORAGE_KEY, value, MESSAGE_TIME_CHANGED_EVENT, 'message time');
}

export class MessageTimeController extends BrowserSettingController<MessageTime> {
  constructor(host: ReactiveControllerHost) {
    super(host, {
      read: readMessageTime,
      write: writeMessageTime,
      storageKey: MESSAGE_TIME_STORAGE_KEY,
      changedEvent: MESSAGE_TIME_CHANGED_EVENT,
    });
  }
}

// ─── Show hop count ──────────────────────────────────────────────────

/**
 * The "Show hop count" setting: when on, each received message's line ends
 * with the fewest hops it was heard over, such as "5 hops". Off by default.
 */
export const DEFAULT_SHOW_HOPS = false;

export const SHOW_HOPS_STORAGE_KEY = 'meshcore-chat-show-hops';

/** Fired on `window` after this page changes the setting. */
export const SHOW_HOPS_CHANGED_EVENT = 'meshcore-chat-show-hops-changed';

/** Read the saved switch. Only a saved "true" turns it on. */
export function readShowHops(): boolean {
  const stored = readStored(SHOW_HOPS_STORAGE_KEY);
  if (stored === 'true') return true;
  if (stored === 'false') return false;
  return DEFAULT_SHOW_HOPS;
}

/** Save the switch and tell every open view on this page. */
export function writeShowHops(on: boolean): void {
  writeStored(SHOW_HOPS_STORAGE_KEY, on ? 'true' : 'false', SHOW_HOPS_CHANGED_EVENT, 'hop count');
}

export class ShowHopsController extends BrowserSettingController<boolean> {
  constructor(host: ReactiveControllerHost) {
    super(host, {
      read: readShowHops,
      write: writeShowHops,
      storageKey: SHOW_HOPS_STORAGE_KEY,
      changedEvent: SHOW_HOPS_CHANGED_EVENT,
    });
  }
}
