import type { ReactiveController, ReactiveControllerHost } from 'lit';

/**
 * The "Chat order" setting: how conversations are ordered within the
 * channel group and the direct-message group of the conversation list.
 *
 * - `recent` (the default): most recent activity first.
 * - `fixed`: the order the radio reports (the order before 0.4.0).
 *
 * The choice is saved per browser in `localStorage`, so each browser
 * and the phone app keep their own setting.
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

/**
 * Read the saved order. A missing, unknown or unreadable value gives the
 * default.
 */
export function readChatOrder(): ChatOrder {
  try {
    const stored = window.localStorage.getItem(CHAT_ORDER_STORAGE_KEY);
    return isChatOrder(stored) ? stored : DEFAULT_CHAT_ORDER;
  } catch {
    return DEFAULT_CHAT_ORDER;
  }
}

/**
 * Save the order and tell every open view on this page. Other tabs learn
 * of it through the browser's own `storage` event.
 */
export function writeChatOrder(order: ChatOrder): void {
  try {
    window.localStorage.setItem(CHAT_ORDER_STORAGE_KEY, order);
  } catch (err) {
    console.warn('Failed to save the chat order setting:', err);
  }
  window.dispatchEvent(new CustomEvent(CHAT_ORDER_CHANGED_EVENT));
}

/**
 * Keeps a Lit element's view of the setting current: reads it when the
 * element is created and again whenever it changes on this page or in
 * another tab, then asks the element to re-render.
 */
export class ChatOrderController implements ReactiveController {
  private _host: ReactiveControllerHost;
  private _value: ChatOrder;

  constructor(host: ReactiveControllerHost) {
    this._host = host;
    this._value = readChatOrder();
    host.addController(this);
  }

  get value(): ChatOrder {
    return this._value;
  }

  set(order: ChatOrder): void {
    writeChatOrder(order);
  }

  hostConnected(): void {
    this._reload();
    window.addEventListener('storage', this._onStorage);
    window.addEventListener(CHAT_ORDER_CHANGED_EVENT, this._reload);
  }

  hostDisconnected(): void {
    window.removeEventListener('storage', this._onStorage);
    window.removeEventListener(CHAT_ORDER_CHANGED_EVENT, this._reload);
  }

  private _onStorage = (e: StorageEvent): void => {
    // `key` is null when another tab cleared all of storage.
    if (e.key === null || e.key === CHAT_ORDER_STORAGE_KEY) this._reload();
  };

  private _reload = (): void => {
    const next = readChatOrder();
    if (next !== this._value) {
      this._value = next;
      this._host.requestUpdate();
    }
  };
}
