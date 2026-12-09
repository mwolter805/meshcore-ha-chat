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
  return message ? `Not sent: ${message}` : 'Not sent. No reason was given.';
}
