/**
 * A failed ``meshcore`` send service call.
 *
 * Home Assistant rejects a failed call with a plain object (``message`` plus,
 * for translated errors, ``translation_key`` and ``translation_placeholders``),
 * not an ``Error``. This keeps those fields so the panel can say why a send was
 * refused without parsing English text.
 */
export class ServiceCallError extends Error {
  /** The parent's own message, without Chat's prefix. */
  readonly serviceMessage?: string;
  readonly translationKey?: string;
  /** Home Assistant sends placeholder values as strings. */
  readonly translationPlaceholders?: Record<string, string>;

  constructor(
    prefix: string,
    fields: {
      serviceMessage?: string;
      translationKey?: string;
      translationPlaceholders?: Record<string, string>;
    },
  ) {
    super(fields.serviceMessage ? `${prefix}: ${fields.serviceMessage}` : prefix);
    this.name = 'ServiceCallError';
    this.serviceMessage = fields.serviceMessage;
    this.translationKey = fields.translationKey;
    this.translationPlaceholders = fields.translationPlaceholders;
  }
}
