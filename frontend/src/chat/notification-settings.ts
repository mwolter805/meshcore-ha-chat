/**
 * The signed-in user's notification settings, shared by the conversation
 * bell and the Settings tab so a change in one shows in the other.
 *
 * The settings live on the server (``meshcore_chat/*_notification_*``);
 * this keeps the last answer and tells listeners when it changes.
 */
import type { HomeAssistant } from '../types';
import {
  getNotificationSettings,
  setConversationBell,
  setNotificationSettings,
  type BellLevel,
  type ConversationKind,
  type NotificationSettings,
} from '../api';

/** The key the backend stores a conversation's bell under. */
export function conversationKey(entryId: string, kind: ConversationKind, chat: string): string {
  const id = kind === 'contact' ? chat.toLowerCase().slice(0, 12) : chat;
  return `${entryId}|${kind}|${id}`;
}

type Listener = (settings: NotificationSettings | null) => void;

let current: NotificationSettings | null = null;
let pending: Promise<NotificationSettings | null> | null = null;
const listeners = new Set<Listener>();

/** A well-formed answer, or null for anything else. */
function checked(value: unknown): NotificationSettings | null {
  const s = value as Partial<NotificationSettings> | null;
  if (
    !s || typeof s !== 'object'
    || !s.bells || typeof s.bells !== 'object'
    || !Array.isArray(s.phones)
  ) {
    return null;
  }
  return {
    service: typeof s.service === 'string' && s.service ? s.service : null,
    sender_only: !!s.sender_only,
    bells: s.bells,
    phones: s.phones,
  };
}

function publish(value: unknown): NotificationSettings | null {
  const settings = checked(value);
  current = settings;
  for (const listener of listeners) listener(settings);
  return settings;
}

/** The last settings read, or null before the first read. */
export function notificationSettings(): NotificationSettings | null {
  return current;
}

/**
 * Read the settings from the server. Calls made while a read is running
 * share it. Resolves to null when the server has no notifications (an
 * older Chat backend) or the read fails.
 */
export function loadNotificationSettings(hass: HomeAssistant): Promise<NotificationSettings | null> {
  if (!pending) {
    let request: Promise<NotificationSettings>;
    try {
      request = Promise.resolve(getNotificationSettings(hass));
    } catch {
      request = Promise.reject(new Error('unavailable'));
    }
    pending = request
      .then((s) => publish(s))
      .catch(() => publish(null))
      .finally(() => { pending = null; });
  }
  return pending;
}

export function onNotificationSettings(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function saveNotificationSettings(
  hass: HomeAssistant,
  settings: { service?: string | null; senderOnly?: boolean },
): Promise<NotificationSettings> {
  const result = await setNotificationSettings(hass, settings);
  publish(result);
  return result;
}

/** The current settings, read again if none were read yet. */
export function knownSettings(): NotificationSettings | null {
  return current;
}

export async function saveConversationBell(
  hass: HomeAssistant,
  entryId: string,
  kind: ConversationKind,
  chat: string,
  level: BellLevel,
): Promise<NotificationSettings> {
  const result = await setConversationBell(hass, entryId, kind, chat, level);
  publish(result);
  return result;
}

/** Forget the cached settings (tests). */
export function resetNotificationSettingsForTest(): void {
  current = null;
  pending = null;
  listeners.clear();
}
