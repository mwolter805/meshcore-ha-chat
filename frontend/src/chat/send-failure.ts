/**
 * Plain-language reason shown under a message that was not sent.
 *
 * The wording is English only. Reasons come from the parent integration's
 * translation key and placeholders, never from parsing its English text; the
 * parent's own message is only the fallback for a reason Chat has no wording
 * for.
 */
import { ServiceCallError } from '../service-call-error';

/** What is known about why a send failed. Every field is optional. */
export interface SendFailureInfo {
  /** The parent's ``translation_key`` for a refused service call. */
  translationKey?: string;
  /** Placeholder values, as strings. */
  placeholders?: Record<string, string>;
  /** The parent's (or Chat's) own message. */
  message?: string;
}

/** Read what is known from whatever a failed send threw. */
export function sendFailureInfoFromError(err: unknown): SendFailureInfo {
  if (err instanceof ServiceCallError) {
    return {
      translationKey: err.translationKey,
      placeholders: err.translationPlaceholders,
      message: err.serviceMessage,
    };
  }
  // Anything else is a JavaScript error raised inside the panel. Its text is
  // for developers (the caller logs it to the console), not for the user.
  return {};
}

/** Words for a message the parent refused as too long, from its placeholders. */
function describeTooLong(placeholders?: Record<string, string>): string | null {
  const size = Number(placeholders?.size);
  const limit = Number(placeholders?.limit);
  if (!Number.isFinite(size) || !Number.isFinite(limit) || size <= 0 || limit <= 0) return null;
  return `Not sent: the message is too long (${size} of ${limit} bytes). Shorten it and try again.`;
}

/** Words for a traffic refusal: how long to wait, rounded to whole seconds. */
function describeTrafficRefusal(placeholders?: Record<string, string>): string {
  const seconds = Number(placeholders?.seconds);
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return 'Not sent: too much recent traffic. Try again shortly.';
  }
  const n = Math.max(1, Math.round(seconds));
  return `Not sent: too much recent traffic. Try again in about ${n} ${n === 1 ? 'second' : 'seconds'}.`;
}

/** The one line shown under a failed bubble. */
export function describeSendFailure(info: SendFailureInfo): string {
  if (info.translationKey === 'traffic_deferred') {
    return describeTrafficRefusal(info.placeholders);
  }
  // The parent's own text suggests a "truncate" option that Chat does not
  // offer, so these two get a Chat line built from their placeholders.
  if (
    info.translationKey === 'channel_message_too_long' ||
    info.translationKey === 'direct_message_too_long'
  ) {
    const line = describeTooLong(info.placeholders);
    if (line) return line;
  }
  const message = info.message?.trim();
  return message ? `Not sent: ${message}` : 'Not sent.';
}

/**
 * A "send failed" notice relayed from the parent integration
 * (`meshcore_message_send_failed`). Only the fields Chat reads are listed.
 */
export interface SendFailedEvent {
  reason?: string;
  message_type?: string;
  /** For a direct message: `public key '<prefix>'` (or `node_id '<name>'`). */
  target?: string;
  channel_idx?: number;
  entry_id?: string;
  /** Short plain text for `rejected`; raw error text for `send_failed` (admins only). */
  detail?: string;
}

/** What the user sees under a message the parent reported as failed. */
export function describeSendFailedEvent(event: SendFailedEvent): string {
  switch (event.reason) {
    case 'contact_not_found':
      return 'Not sent: this contact is not in the contact list.';
    case 'not_connected':
      return 'Not sent: the radio is not connected.';
    case 'rejected': {
      const detail = event.detail?.trim();
      return detail
        ? `Not sent: the radio refused the message (${detail}).`
        : 'Not sent: the radio refused the message.';
    }
    case 'send_failed':
      // An unexpected error: the message may already have gone out.
      return 'May not have been sent. Check before sending again.';
    default:
      return 'Not sent.';
  }
}

/** The send currently waiting for the parent's answer. */
export interface PendingSend {
  kind: 'direct' | 'channel';
  /** Contact public key prefix (direct) or channel index as text (channel). */
  target: string;
  entryId?: string;
}

/**
 * Does a relayed failure belong to this pending send?
 *
 * The notice carries no message text, so the match is by kind and target:
 * the exact quoted public key prefix for a direct message, the channel index
 * for a channel message. The entry is compared only when both sides name one.
 * Another person sending to the same target at the same moment would match
 * too (a known limit).
 */
export function failureMatchesSend(event: SendFailedEvent, send: PendingSend): boolean {
  // The parent raises an error for these two as well, and that error carries
  // the exact reason (seconds to wait, size and limit), so it is left to the
  // service-call path.
  if (event.reason === 'too_long' || event.reason === 'traffic_policy') return false;
  if (event.entry_id && send.entryId && event.entry_id !== send.entryId) return false;
  if (send.kind === 'direct') {
    if (event.message_type !== 'direct') return false;
    const m = /^public key '([^']*)'$/.exec(event.target ?? '');
    return !!m && m[1].toLowerCase() === send.target.toLowerCase();
  }
  if (event.message_type !== 'channel') return false;
  return event.channel_idx !== undefined && String(event.channel_idx) === send.target;
}
