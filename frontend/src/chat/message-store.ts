import type {
  PanelConfig,
  ChatMessage,
  DeliveryStatus,
  HomeAssistant,
  StoredMessage,
} from '../types';
import {
  generateId,
  extractMentions,
  toClientMessage,
  deriveFloodScope,
  liveRxLogData,
  toMessageType,
} from './message-parser';
import { CHECK_HIDDEN_MAX_IDS, checkHidden, getMessagesAround } from '../api';
import { subscribeRelay, type RelayEvent } from './event-relay';
import {
  CHANNEL_PREFIX_REGEX,
  FETCH_MAX_RETRIES,
} from '../constants';

/** Background polling interval (30s — real-time events handle instant display) */
const POLL_INTERVAL_MS = 30_000;
/** Poll interval when API is erroring */
const ERROR_POLL_INTERVAL_MS = 60_000;
/** Fired by the backend when a radio's spam rules change. */
export const SPAM_RULES_UPDATED_EVENT = 'meshcore_chat_spam_rules_updated';

/**
 * Manages message fetching from the persistent message store, real-time
 * updates via WebSocket events, and optimistic rendering.
 *
 * Replaces the previous logbook-based implementation. Messages are now
 * fetched as structured JSON from meshcore/get_stored_messages, eliminating
 * text parsing, delivery caches, localStorage caching, and carry-forward
 * merge logic.
 */
export class MessageStore {
  private _messages: ChatMessage[] = [];
  private _pendingCalls = new Map<string, ChatMessage>();
  private _loading = false;
  private _error: string | null = null;
  private _entityId: string | null = null;
  private _config: PanelConfig;
  private _hass: HomeAssistant | null = null;
  private _pollTimer: ReturnType<typeof setTimeout> | null = null;
  /** Real-time event subscriptions (meshcore_message, meshcore_delivery_update) */
  private _realtimeSubscriptions: Array<() => void> = [];
  private _realtimeGeneration = 0;
  private _retryCount = 0;
  private _onChange: (() => void) | null = null;
  private _fetchDebounce: ReturnType<typeof setTimeout> | null = null;
  private _active = false;

  // Lazy loading state
  private _hasOlderMessages = true;
  private _loadingOlder = false;

  // ─── Bidirectional load + read-receipt plumbing ──────────────────────
  //
  // `_hasNewerMessages` flips true on anchored open when the backend
  // reports `has_more_after`; flips false again once `loadNewerMessages`
  // catches up to the conversation tail. `_onChatScroll` reads
  // it to gate viewport-based mark-read (you can't be "at the newest
  // message" if there are unloaded newer messages).
  //
  // `_userAtBottom` is set by the scroll handler via
  // `setUserAtBottom()`. Defaulting to `false` makes the realtime path
  // conservative before the scroll handler has run — any incoming
  // arrival ticks the indicator counter, which is harmless because the
  // indicator is only rendered while the user is scrolled away.
  //
  // `_newMessagesWhileAway` is the counter behind the "↓ N new" indicator.
  // `_handleRealtimeMessage` increments it on a new incoming arrival when
  // `_userAtBottom === false`. The counter resets when
  // `setUserAtBottom(true)` is called AND `!_hasNewerMessages` — being at
  // the bottom of a partial buffer with unloaded newer messages on disk
  // is *not* "caught up."
  private _hasNewerMessages = false;
  private _loadingNewer = false;
  private _newMessagesWhileAway = 0;
  private _userAtBottom = false;

  // Spam filter: how many messages of this conversation the radio's hide
  // rules hide (whole conversation, from the backend; drives the dot on the
  // show-hidden icon). Hidden messages arrive marked ``hidden``.
  private _hiddenCount = 0;

  constructor(config: PanelConfig) {
    this._config = config;
  }

  /** Messages in this conversation that spam rules hide. */
  get hiddenCount(): number {
    return this._hiddenCount;
  }

  private _takeHiddenCount(result: { hidden_count?: number }): void {
    if (typeof result.hidden_count === 'number') this._hiddenCount = result.hidden_count;
  }

  /**
   * Re-check which loaded messages are hidden, after the rules changed.
   * Updates the messages in place, so the list keeps its scroll position.
   */
  async refreshHidden(): Promise<void> {
    const entityId = this._entityId;
    const hass = this._hass;
    if (!hass || !entityId) return;
    const ids = this._messages
      .filter((m) => !m.id.startsWith('rt_') && !m.id.startsWith('optimistic_'))
      .map((m) => m.id);
    try {
      // The backend takes at most CHECK_HIDDEN_MAX_IDS ids per call.
      const hidden = new Set<string>();
      let hiddenCount = this._hiddenCount;
      for (let i = 0; i < ids.length || i === 0; i += CHECK_HIDDEN_MAX_IDS) {
        const result = await checkHidden(hass, entityId, ids.slice(i, i + CHECK_HIDDEN_MAX_IDS));
        if (this._entityId !== entityId) return;
        result.hidden.forEach((id) => hidden.add(id));
        hiddenCount = result.hidden_count;
      }
      // Only update the messages that were checked: any that arrived while
      // waiting came from the server already marked.
      const checked = new Set(ids);
      for (const m of this._messages) {
        if (!checked.has(m.id)) continue;
        if (hidden.has(m.id)) m.hidden = true;
        else delete m.hidden;
      }
      this._hiddenCount = hiddenCount;
      this._notify();
    } catch {
      // An older backend without the command: the next fetch catches up.
    }
  }

  get messages(): ChatMessage[] {
    return this._messages;
  }

  get loading(): boolean {
    return this._loading;
  }

  get error(): string | null {
    return this._error;
  }

  get entityId(): string | null {
    return this._entityId;
  }

  get loadingOlder(): boolean {
    return this._loadingOlder;
  }

  get hasOlderMessages(): boolean {
    return this._hasOlderMessages;
  }

  // ─── Bidirectional load + read-receipt plumbing ──────────────────────

  get loadingNewer(): boolean {
    return this._loadingNewer;
  }

  get hasNewerMessages(): boolean {
    return this._hasNewerMessages;
  }

  /**
   * Number of new incoming messages that arrived while the user was
   * scrolled away from the bottom of the buffer. Drives the "↓ N new"
   * indicator.
   */
  get newMessagesWhileAway(): number {
    return this._newMessagesWhileAway;
  }

  /**
   * Chat-page calls this from its scroll handler. ``true`` means the
   * user has the bottom of the buffer in view. Combined with
   * ``!hasNewerMessages``, this is what counts as "the user has actually
   * seen the newest message" — the trigger for viewport-based mark-read.
   *
   * When transitioning from away → at-bottom AND the buffer tail is the
   * conversation's newest (``!_hasNewerMessages``), reset
   * ``_newMessagesWhileAway`` — being at the bottom of a partial buffer
   * with unloaded newer messages on disk is *not* the same as being
   * caught up.
   */
  setUserAtBottom(value: boolean): void {
    if (this._userAtBottom === value) return;
    this._userAtBottom = value;
    if (value && !this._hasNewerMessages && this._newMessagesWhileAway > 0) {
      this._newMessagesWhileAway = 0;
      this._notify();
    }
  }

  /**
   * The "↓ N new" indicator click handler resets the counter once
   * the indicator's `_jumpToBottom` flow has loaded any unloaded newer
   * messages and scrolled to the bottom. Exposed as a public method so
   * the indicator's onClick can clear the badge in the same tick the
   * mark-read fires.
   */
  resetNewMessagesCounter(): void {
    if (this._newMessagesWhileAway === 0) return;
    this._newMessagesWhileAway = 0;
    this._notify();
  }

  /**
   * Set the change callback — called whenever messages, loading, or error state changes.
   */
  setOnChange(callback: () => void): void {
    this._onChange = callback;
  }

  /**
   * Update the hass object (called on every hass change).
   */
  setHass(hass: HomeAssistant): void {
    this._hass = hass;
  }

  /**
   * Update config.
   */
  setConfig(config: PanelConfig): void {
    const radioChanged = config.entry_id !== this._config.entry_id;
    this._config = config;
    if (radioChanged) {
      this._pendingCalls.clear();
      this._stopUpdates();
      this._entityId = null;
      this._messages = [];
      this._active = false;
      this._notify();
    }
  }

  /**
   * Switch to a new entity. Triggers fresh fetch from the message store.
   *
   * The optional ``anchorId`` parameter routes the open through
   * ``_fetchAroundAnchor``, which loads ``before_limit``
   * messages older than the anchor + ``after_limit`` messages newer in a
   * single round-trip. ``_hasOlderMessages`` and ``_hasNewerMessages``
   * are then both seeded from the response's ``has_more_before`` /
   * ``has_more_after`` flags so the symmetric lazy-load triggers can
   * fire correctly. ``anchorId`` defaults to ``null`` so a caller that
   * omits it keeps the plain newest-50 behaviour; ``chat-page.ts``
   * passes ``lastRead?.[entityId] ?? null`` for anchor-driven open.
   */
  async switchEntity(
    entityId: string | null,
    anchorId: string | null = null,
  ): Promise<void> {
    if (entityId === this._entityId) return;

    // Cleanup previous subscriptions
    this._stopUpdates();

    this._entityId = entityId;
    this._pendingCalls.clear();
    this._messages = [];
    this._error = null;
    this._retryCount = 0;
    this._hasOlderMessages = true;
    this._loadingOlder = false;
    this._hasNewerMessages = false;
    this._loadingNewer = false;
    this._newMessagesWhileAway = 0;
    this._userAtBottom = false;
    this._hiddenCount = 0;

    if (!entityId) {
      this._active = false;
      this._notify();
      return;
    }

    this._active = true;

    // Start real-time updates before the fetch
    this._startUpdates(entityId);

    // Fetch messages from the store
    if (anchorId) {
      await this._fetchAroundAnchor(entityId, anchorId);
    } else {
      await this._fetchMessages(entityId);
    }
  }

  /**
   * Force a full refresh.
   */
  async refresh(): Promise<void> {
    if (this._entityId) {
      await this._fetchMessages(this._entityId);
    }
  }

  /**
   * Add a local optimistic message immediately (before API confirmation).
   */
  addOptimisticMessage(sender: string, text: string): string {
    const now = new Date();
    const tempId = `optimistic_${now.getTime()}_${Math.random().toString(36).slice(2, 8)}`;

    const msg: ChatMessage = {
      id: tempId,
      sender,
      text,
      timestamp: now,
      isOutgoing: true,
      isSystem: false,
      raw: `${sender}: ${text}`,
      mentions: [],
    };

    this._messages = [...this._messages, msg];
    // Keep the original call separate from any heuristic success association.
    this._pendingCalls.set(tempId, { ...msg });
    this._notify();
    return tempId;
  }

  confirmOptimisticMessage(id: string): void {
    this._pendingCalls.delete(id);
  }

  markOptimisticFailed(id: string, reason?: string): void {
    const original = this._pendingCalls.get(id);
    this._pendingCalls.delete(id);
    if (!original) return;
    const failed: ChatMessage = {
      ...original,
      deliveryStatus: { status: 'failed', collecting: false },
      ...(reason ? { failureReason: reason } : {}),
    };
    this._messages = [...this._messages.filter(m => m.id !== id), failed];
    this._messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
    this._notify();
  }

  /**
   * Load older messages using cursor-based pagination.
   * Called when user scrolls near the top of the chat.
   */
  async loadOlderMessages(): Promise<void> {
    if (this._loadingOlder || !this._hasOlderMessages || !this._hass || !this._entityId) {
      return;
    }

    this._loadingOlder = true;
    this._notify();

    try {
      // Cursor: oldest non-temporary message ID
      const oldestReal = this._messages.find(
        (m) => !m.id.startsWith('rt_') && !m.id.startsWith('optimistic_'),
      );

      const msg: Record<string, unknown> = {
        type: 'meshcore_chat/get_stored_messages',
        entity_id: this._entityId,
        limit: 50,
      };
      if (oldestReal) msg.before = oldestReal.id;

      const result = await this._hass.callWS<{
        messages: StoredMessage[];
        has_more: boolean;
        hidden_count?: number;
      }>(msg);

      const older = result.messages.map(toClientMessage);
      this._hasOlderMessages = result.has_more;
      this._takeHiddenCount(result);

      // Deduplicate against existing messages
      const existingIds = new Set(this._messages.map((m) => m.id));
      const newMessages = older.filter((m) => !existingIds.has(m.id));

      if (newMessages.length > 0) {
        this._messages = [...newMessages, ...this._messages];
        this._messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      }
    } catch {
      // Silently fail — user can try scrolling up again
    } finally {
      this._loadingOlder = false;
      this._notify();
    }
  }

  /**
   * Load newer messages using cursor-based pagination.
   *
   * Symmetric counterpart to ``loadOlderMessages`` — used by
   * ``_onChatScroll`` when the user scrolls within
   * ``LAZY_LOAD_TRIGGER_PX`` of the bottom *and* ``hasNewerMessages``
   * is true (i.e., the buffer tail isn't yet the conversation's
   * newest).
   *
   * The cursor is the newest non-temporary message id in the buffer
   * (skipping ``rt_*`` and ``optimistic_*`` placeholders, which the
   * backend never knows about). Reuses ``meshcore_chat/get_stored_
   * messages`` with the ``after`` query — the same endpoint the existing
   * ``_pollFetch`` consumes — and flips ``_hasNewerMessages`` from the
   * response's ``has_more`` flag so the next scroll-down knows when to
   * stop firing.
   *
   * No-op when there's nothing newer to load, or when an existing fetch
   * is in flight, or when the entity / hass aren't set yet. The error
   * branch is silent (matches ``loadOlderMessages``) — the scroll
   * handler will retry on the next scroll event.
   */
  async loadNewerMessages(): Promise<void> {
    if (
      this._loadingNewer ||
      !this._hasNewerMessages ||
      !this._hass ||
      !this._entityId
    ) {
      return;
    }

    this._loadingNewer = true;
    this._notify();

    try {
      // Cursor: newest non-temporary message id in the buffer
      let afterId: string | undefined;
      for (let i = this._messages.length - 1; i >= 0; i--) {
        const id = this._messages[i].id;
        if (!id.startsWith('rt_') && !id.startsWith('optimistic_')) {
          afterId = id;
          break;
        }
      }

      const msg: Record<string, unknown> = {
        type: 'meshcore_chat/get_stored_messages',
        entity_id: this._entityId,
        limit: 50,
      };
      if (afterId) msg.after = afterId;

      const result = await this._hass.callWS<{
        messages: StoredMessage[];
        has_more: boolean;
        hidden_count?: number;
      }>(msg);

      const newer = result.messages.map(toClientMessage);
      this._hasNewerMessages = result.has_more;
      this._takeHiddenCount(result);

      // Strip rt_ versions of the freshly-stored messages, then dedup.
      const newerIds = new Set(newer.map((m) => m.id));
      this._messages = this._messages.filter(
        (m) => !m.id.startsWith('rt_') || !newerIds.has(m.id.substring(3)),
      );
      const existingIds = new Set(this._messages.map((m) => m.id));
      const filtered = newer.filter((m) => !existingIds.has(m.id));

      if (filtered.length > 0) {
        this._messages = [...this._messages, ...filtered];
        this._messages.sort(
          (a, b) => a.timestamp.getTime() - b.timestamp.getTime(),
        );

        // Enforce max_messages limit. Trimming from the head (older end)
        // preserves the just-loaded newer messages and bumps
        // ``_hasOlderMessages`` so scroll-up can refetch the trimmed
        // window. Mirrors the policy in `_fetchMessages` / `_pollFetch`.
        const maxMessages = this._config.max_messages ?? 500;
        if (this._messages.length > maxMessages) {
          this._messages = this._messages.slice(-maxMessages);
          this._hasOlderMessages = true;
        }
      }
    } catch {
      // Silent fail — the scroll handler retries on the next event
    } finally {
      this._loadingNewer = false;
      this._notify();
    }
  }

  /**
   * Ensure messages around a specific timestamp are loaded so the UI
   * can scroll to a search result. Loads progressively older batches
   * until the target message is found or the store is exhausted.
   */
  async fetchAroundTimestamp(isoTimestamp: string): Promise<boolean> {
    const targetTime = new Date(isoTimestamp).getTime();

    // Check if a message near this timestamp is already loaded
    const existing = this._messages.find(
      (m) => Math.abs(m.timestamp.getTime() - targetTime) < 2000,
    );
    if (existing) return true;

    // Load older batches until we find it or exhaust the store
    let attempts = 0;
    const maxAttempts = 20; // Safety limit
    while (this._hasOlderMessages && attempts < maxAttempts) {
      await this.loadOlderMessages();
      attempts++;
      const found = this._messages.find(
        (m) => Math.abs(m.timestamp.getTime() - targetTime) < 2000,
      );
      if (found) return true;
    }
    return false;
  }

  /**
   * Pause updates — stop polling and WebSocket, but keep onChange callback.
   */
  pause(): void {
    this._stopUpdates();
    this._active = false;
    if (this._fetchDebounce) {
      clearTimeout(this._fetchDebounce);
      this._fetchDebounce = null;
    }
  }

  /**
   * Resume updates — restart polling and WebSocket.
   */
  async resume(): Promise<void> {
    if (this._entityId && !this._active) {
      this._active = true;
      this._startUpdates(this._entityId);
      await this._fetchMessages(this._entityId);
    }
  }

  /**
   * Full cleanup — only for permanent discard.
   */
  destroy(): void {
    this._pendingCalls.clear();
    this._stopUpdates();
    this._active = false;
    if (this._fetchDebounce) {
      clearTimeout(this._fetchDebounce);
      this._fetchDebounce = null;
    }
    this._onChange = null;
  }

  private _keepOptimistic(message: ChatMessage, fetched: ChatMessage[]): boolean {
    // A service error identifies only its local call, never a server row.
    if (message.deliveryStatus?.status === 'failed') return true;
    const copy = message.sendId
      ? fetched.find(m => m.sendId === message.sendId || m.id === message.sendId)
      : undefined;
    return !copy;
  }

  /** Fetch messages from the persistent message store via WS command. */
  private async _fetchMessages(entityId: string): Promise<void> {
    if (!this._hass) return;

    this._loading = true;
    this._notify();

    try {
      const limit = 50;
      const result = await this._hass.callWS<{
        messages: StoredMessage[];
        has_more: boolean;
        hidden_count?: number;
      }>({
        type: 'meshcore_chat/get_stored_messages',
        entity_id: entityId,
        limit,
      });

      const fetched = result.messages.map(toClientMessage);
      this._hasOlderMessages = result.has_more;
      this._takeHiddenCount(result);

      // Merge: keep rt_ and optimistic messages that don't yet have a store match
      const fetchedIds = new Set(fetched.map((m) => m.id));
      const kept = this._messages.filter((m) => {
        if (m.id.startsWith('optimistic_')) {
          return this._keepOptimistic(m, fetched);
        }
        if (m.id.startsWith('rt_')) {
          // Remove rt_ messages once the stored version arrives
          const baseId = m.id.substring(3); // strip 'rt_' prefix
          return !fetchedIds.has(baseId);
        }
        return false; // Drop any other old messages — store is authoritative
      });

      this._messages = [...fetched, ...kept];
      this._messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

      // Enforce max_messages limit
      const maxMessages = this._config.max_messages ?? 500;
      if (this._messages.length > maxMessages) {
        this._messages = this._messages.slice(-maxMessages);
        this._hasOlderMessages = true;
      }

      this._error = null;
      this._retryCount = 0;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this._error = `Failed to fetch messages: ${message}`;
      this._retryCount++;
    } finally {
      this._loading = false;
      this._notify();
    }
  }

  /**
   * Fetch a window around an anchor message id.
   *
   * Backed by ``meshcore_chat/get_messages_around``.
   * The window includes the anchor itself; the response carries an
   * ``anchor_index`` offset for the panel's divider-positioning logic.
   *
   * Sets BOTH ``_hasOlderMessages`` and ``_hasNewerMessages`` from the
   * response flags, where ``_fetchMessages`` only seeds
   * ``_hasOlderMessages`` (the newest-50 path is always at the tail by
   * construction). Failing to seed ``_hasNewerMessages`` would silently
   * disable the symmetric scroll-down trigger.
   *
   * Merge logic mirrors ``_fetchMessages``: rt_/optimistic placeholders
   * arriving between ``switchEntity`` clearing ``_messages`` and the WS
   * call returning are reconciled the same way (rt_ entries dropped if
   * the stored copy is in the window; optimistic entries dropped if a
   * matching real version arrives). For the anchor-driven open this is
   * usually a no-op because the buffer was just cleared, but the gap
   * is wide enough that a real-time event during the await is plausible.
   */
  private async _fetchAroundAnchor(
    entityId: string,
    anchorId: string,
  ): Promise<void> {
    if (!this._hass) return;

    this._loading = true;
    this._notify();

    try {
      const result = await getMessagesAround(this._hass, entityId, anchorId);

      const fetched = result.messages.map(toClientMessage);
      this._hasOlderMessages = result.has_more_before;
      this._hasNewerMessages = result.has_more_after;
      this._takeHiddenCount(result);

      // Same merge policy as _fetchMessages — see comment block in
      // that method. Anything that's not a stored, optimistic, or
      // rt_-not-yet-superseded message gets dropped (the store is
      // authoritative).
      const fetchedIds = new Set(fetched.map((m) => m.id));
      const kept = this._messages.filter((m) => {
        if (m.id.startsWith('optimistic_')) {
          return this._keepOptimistic(m, fetched);
        }
        if (m.id.startsWith('rt_')) {
          const baseId = m.id.substring(3);
          return !fetchedIds.has(baseId);
        }
        return false;
      });

      this._messages = [...fetched, ...kept];
      this._messages.sort(
        (a, b) => a.timestamp.getTime() - b.timestamp.getTime(),
      );

      // Anchor-driven open windows are bounded by before_limit +
      // after_limit (75 by default), so max_messages trim is unlikely
      // to fire here — but apply it defensively in case rt_/optimistic
      // carryover puts us over. Trim from the head (older end) to
      // preserve the freshly-loaded after-window.
      const maxMessages = this._config.max_messages ?? 500;
      if (this._messages.length > maxMessages) {
        this._messages = this._messages.slice(-maxMessages);
        this._hasOlderMessages = true;
      }

      this._error = null;
      this._retryCount = 0;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this._error = `Failed to fetch messages: ${message}`;
      this._retryCount++;
    } finally {
      this._loading = false;
      this._notify();
    }
  }

  /**
   * Start real-time updates (event subscriptions + background polling).
   */
  private _startUpdates(entityId: string): void {
    this._startPolling(entityId);
    this._subscribeRealtime(entityId).catch(() => {
      // Event subscription failed, polling is still active as fallback
    });
  }

  /**
   * Subscribe to real-time WebSocket events for instant message display.
   */
  private async _subscribeRealtime(entityId: string): Promise<void> {
    if (!this._hass) return;
    const generation = this._realtimeGeneration;

    // One relay subscription carries both event types: meshcore_message
    // (incoming and outgoing messages) and meshcore_delivery_update
    // (delivery status). It works for every user; administrators fall
    // back to Home Assistant's own feed if the relay is missing.
    const unsub = await subscribeRelay(
      this._hass,
      ['meshcore_message', 'meshcore_delivery_update'],
      { entity_id: entityId, entry_id: this._config.entry_id },
      (event: RelayEvent) => {
        if (
          generation !== this._realtimeGeneration ||
          !this._active ||
          this._entityId !== entityId ||
          event.data.entity_id !== entityId
        ) {
          return;
        }
        if (event.event_type === 'meshcore_message') {
          this._handleRealtimeMessage(event.data);
        } else if (event.event_type === 'meshcore_delivery_update') {
          this._handleDeliveryUpdate(event.data);
        }
      },
    );
    if (generation !== this._realtimeGeneration) {
      unsub();
      return;
    }
    this._realtimeSubscriptions = [unsub];

    // Spam rules changed for this radio: re-check the loaded messages.
    // A separate subscription, because a backend without the spam filter
    // refuses the whole list when one event is unknown to it.
    const entryId = this._config.entry_id;
    if (!entryId) return;
    try {
      const unsubRules = await subscribeRelay(
        this._hass,
        [SPAM_RULES_UPDATED_EVENT],
        { entry_id: entryId },
        (event: RelayEvent) => {
          if (
            generation !== this._realtimeGeneration ||
            !this._active ||
            event.data.entry_id !== entryId
          ) {
            return;
          }
          void this.refreshHidden();
        },
      );
      if (generation !== this._realtimeGeneration) {
        unsubRules();
        return;
      }
      this._realtimeSubscriptions.push(unsubRules);
    } catch {
      // Older backend: hidden state updates on the next fetch instead.
    }
  }

  /**
   * Handle incoming meshcore_message event.
   * Renders the message immediately from the event payload for near-instant
   * display, then triggers a debounced store fetch for confirmation.
   */
  private _handleRealtimeMessage(eventData: Record<string, unknown>): void {
    if (eventData.entry_id && this._config.entry_id && eventData.entry_id !== this._config.entry_id) return;
    const sender = String(eventData.sender_name || eventData.sender || eventData.pubkey_prefix || 'Unknown');
    const text = (eventData.message ?? eventData.text) as string;
    const author = (eventData.author as string | null | undefined) ?? undefined;
    const signature = (eventData.signature as string | undefined) || undefined;
    const isOutgoing = typeof eventData.outgoing === 'boolean' ? eventData.outgoing : sender === this._config.node_name;

    // Skip outgoing messages — they are already shown via the optimistic path.
    // Update delivery status on the existing optimistic message instead.
    if (isOutgoing) {
      if (sender && text) {
        const ackReceived = eventData.ack_received as boolean | undefined;
        const repeaterCount = eventData.repeater_count as number | undefined;
        const rxLogData = eventData.rx_log_data as Array<Record<string, unknown>> | undefined;
        const messageType = eventData.message_type as string | undefined;

        let deliveryStatus: DeliveryStatus;
        if (messageType === 'dm' || messageType === 'direct') {
          deliveryStatus = {
            status: ackReceived === true ? 'delivered' : 'sent',
            ackReceived: ackReceived ?? undefined,
          };
        } else {
          const count = repeaterCount ?? (rxLogData?.length ?? 0);
          deliveryStatus = {
            status: 'sent',
            repeaterCount: count,
          };
        }

        deliveryStatus.repeatsObservable = eventData.repeats_observable as boolean | undefined;
        deliveryStatus.collecting = eventData.collecting as boolean | undefined;
        const sendId = eventData.send_id as string | undefined;
        const exact = this._messages.find(m => sendId && (m.sendId === sendId || m.id === sendId));
        const candidates = this._messages.filter(m => m.id.startsWith('optimistic_') && !m.sendId && m.deliveryStatus?.status !== 'failed' && m.sender === sender && m.text === text);
        const m = exact ?? (candidates.length === 1 ? candidates[0] : undefined);
        if (m) {
          m.sendId = sendId;
          if (m.deliveryStatus?.status !== 'failed') m.deliveryStatus = deliveryStatus;
          if (rxLogData) m.rxLogData = rxLogData;
          this._notify();
        }
      }
      // Trigger store fetch to replace optimistic with stored version.
      // Only fire the newest-50 rebuild when the buffer truly represents
      // the full conversation tail with no unloaded older messages — the
      // only case where `_fetchMessages`'s no-cursor newest-50 fetch is
      // idempotent against the buffer. Gating on `!_hasNewerMessages`
      // alone (mirroring `_pollFetch`'s gate
      // at line 887) is insufficient, because `_pollFetch` uses an `after`-cursor that
      // can't evict older content; `_fetchMessages` can. Empirical
      // repro: anchor-driven reopen of a caught-up conversation
      // (cursor at newest, after-window empty → `_hasNewerMessages =
      // false`, `_hasOlderMessages = true`); user sends a message,
      // outgoing branch fires `_debouncedFetch`, newest-50 returns
      // 50 messages while buffer had 26 → 24 older bubbles prepended
      // → viewport "jumps up" ~20 messages. Adding the
      // `!_hasOlderMessages` clause closes the prepend-eviction
      // case symmetrically with the append-eviction case.
      //
      // Optimistic-to-stored reconciliation remains safe: the
      // outgoing in-place loop above already updates the
      // `optimistic_*` entry with the event payload's rxLogData
      // etc.; the debounced fetch was a backup hygiene step, not a
      // content-correctness requirement. When the user later scrolls
      // past the optimistic via `loadNewerMessages` (cursor-based),
      // the stored version is loaded and dedupe at lines 372-377
      // filters the optimistic entry. switchEntity clears the buffer
      // entirely on conversation change, bounding the optimistic_
      // lifetime.
      if (
        this._entityId &&
        !this._hasNewerMessages &&
        !this._hasOlderMessages
      ) {
        this._debouncedFetch(this._entityId);
      }
      return;
    }

    // Incoming message — render immediately with rt_ prefix for dedup
    if (sender && text) {
      const strippedText = text.replace(CHANNEL_PREFIX_REGEX, '');
      let displayText = strippedText;
      const senderPrefix = sender + ': ';
      if (displayText.startsWith(senderPrefix)) {
        displayText = displayText.substring(senderPrefix.length);
      }

      // Use the raw timestamp string from the event for ID generation so
      // the hash matches the backend's generate_message_id() exactly.
      // Python's datetime.isoformat() includes microseconds and no 'Z',
      // while JS Date.toISOString() truncates to ms and appends 'Z'.
      const timestampStr = (eventData.timestamp as string) || new Date().toISOString();
      const timestamp = new Date(timestampStr);

      const baseId = (eventData.id || eventData.message_id || eventData.send_id) as string || generateId(timestampStr, sender, text);
      const id = `rt_${baseId}`;

      // Only insert if not already present
      const alreadyExists = this._messages.some(
        (m) => m.id === id || m.id === baseId,
      );
      if (!alreadyExists) {
        const mentions = extractMentions(displayText);
        const rxLogData = eventData.rx_log_data as Array<Record<string, unknown>> | undefined;
        // A direct message carries its hop count only at the top level;
        // build its single entry as the companion store does.
        const shownRxLogData = liveRxLogData(rxLogData, eventData.hop_count);
        // The relay marks a message that a spam rule hides.
        const hidden = eventData.hidden === true;

        const msg: ChatMessage = {
          id,
          sender,
          author,
          signature,
          text: displayText,
          timestamp,
          isOutgoing: false,
          isSystem: false,
          raw: text,
          mentions,
          rxLogData: shownRxLogData,
          messageType: toMessageType(eventData.message_type),
          // Show the inbound region scope immediately when the event
          // already carries rx_log_data; the debounced store refetch
          // reconciles to the hoisted top-level value otherwise.
          ...deriveFloodScope(rxLogData),
          ...(hidden ? { hidden: true } : {}),
        };

        this._messages.push(msg);
        this._messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

        if (hidden) this._hiddenCount++;

        // When the user is scrolled away from the
        // bottom (or there are unloaded newer messages on disk), tick
        // the indicator counter. chat-page reads this to render the
        // "↓ N new" sticky button. The "newer messages exist on disk"
        // branch matters for the anchor-open case where the user lands
        // mid-conversation and a fresh real-time event appears in the
        // bottom strip of the buffer — the user may be scrolled near
        // bottom but still NOT at the conversation's actual newest.
        // A hidden message is not news: it never ticks the counter.
        if (!hidden && (!this._userAtBottom || this._hasNewerMessages)) {
          this._newMessagesWhileAway++;
        }

        this._notify();
      }
    }

    // Trigger debounced store fetch to get the authoritative stored
    // version. See the matching gate in the outgoing branch above;
    // same rationale. The `!_hasOlderMessages` clause is required because
    // `_fetchMessages` (no-cursor newest-50) can prepend older
    // bubbles to the buffer when the anchor-buffer is shorter than
    // 50, shifting the user's viewport upward — symmetric eviction
    // case to the append-eviction one.
    if (
      this._entityId &&
      !this._hasNewerMessages &&
      !this._hasOlderMessages
    ) {
      this._debouncedFetch(this._entityId);
    }
  }

  /**
   * Debounced fetch — coalesces multiple rapid real-time events into a single store query.
   */
  private _debouncedFetch(entityId: string): void {
    if (this._fetchDebounce) {
      clearTimeout(this._fetchDebounce);
    }
    this._fetchDebounce = setTimeout(async () => {
      this._fetchDebounce = null;
      if (!this._active) return;
      try {
        await this._fetchMessages(entityId);
      } catch {
        // _fetchMessages has its own error handling
      }
    }, 500);
  }

  /**
   * Handle meshcore_delivery_update event (delivery status for messages).
   * Updates in-memory messages directly for instant UI feedback.
   * The store is updated by the backend independently.
   */
  private _handleDeliveryUpdate(eventData: Record<string, unknown>): void {
    if (eventData.entry_id && this._config.entry_id && eventData.entry_id !== this._config.entry_id) return;
    // Handle incoming message delivery updates (progressive rx_log_data)
    const rxLogData = eventData.rx_log_data as Array<Record<string, unknown>> | undefined;
    const progressive = eventData.progressive as boolean | undefined;
    if (progressive && rxLogData && rxLogData.length > 0) {
      const senderName = eventData.sender_name as string | undefined;
      const messageText = eventData.message as string | undefined;
      const eventTimestamp = eventData.timestamp as string | undefined;

      if (senderName && messageText) {
        const eventTime = eventTimestamp ? new Date(eventTimestamp).getTime() : 0;
        for (let i = this._messages.length - 1; i >= 0; i--) {
          const m = this._messages[i];
          if (
            !m.isOutgoing &&
            m.sender === senderName &&
            m.text === messageText &&
            (!eventTime || Math.abs(m.timestamp.getTime() - eventTime) < 10000)
          ) {
            m.rxLogData = rxLogData;
            m.repeaterCount = rxLogData.length;
            this._notify();
            return;
          }
        }
      }
    }

    // Handle outgoing message delivery status
    const sendId = eventData.send_id as string | undefined;
    const status = (eventData.delivery_status ?? eventData.status) as string | undefined;
    const repeaterCount = eventData.repeater_count as number | undefined;
    const ackReceived = eventData.ack_received as boolean | undefined;
    const roundTripMs = eventData.round_trip_ms as number | undefined;
    const isProgressive = eventData.progressive as boolean | undefined;

    if (!sendId) return;

    let derivedStatus: DeliveryStatus['status'];
    if (status) {
      derivedStatus = status as DeliveryStatus['status'];
    } else if (ackReceived === true) {
      derivedStatus = 'delivered';
    } else if (isProgressive && (repeaterCount === undefined || repeaterCount === 0)) {
      derivedStatus = 'waiting';
    } else {
      derivedStatus = 'sent';
    }

    const msg = this._messages.find(m => m.isOutgoing && (m.sendId === sendId || m.id === sendId));

    if (msg) {
      if (msg.deliveryStatus?.collecting === false && isProgressive) return;
      if (msg.deliveryStatus?.status === 'failed' && derivedStatus !== 'failed') return;
      msg.deliveryStatus = {
        ...msg.deliveryStatus,
        status: isProgressive ? (msg.deliveryStatus?.status ?? 'sent') : derivedStatus,
        repeatsObservable: (eventData.repeats_observable as boolean | undefined) ?? msg.deliveryStatus?.repeatsObservable,
        collecting: (eventData.collecting as boolean | undefined) ?? isProgressive ?? msg.deliveryStatus?.collecting,
        repeaterCount,
        ackReceived,
        roundTripMs,
      };
      if (rxLogData) msg.rxLogData = rxLogData;
      if (repeaterCount !== undefined) {
        msg.repeaterCount = repeaterCount;
      }
      this._notify();
    }
  }

  /**
   * Incremental poll fetch — only requests messages newer than the most
   * recent stored message. Used by the 30s background poll to avoid
   * re-fetching the entire conversation on every cycle.
   */
  private async _pollFetch(entityId: string): Promise<void> {
    if (!this._hass) return;

    // When the buffer tail isn't the conversation's
    // actual newest (anchor-driven open with unloaded messages newer
    // than the after-window), polling's `after`-cursor query would
    // jump straight from the current tail to the conversation's true
    // tail and append a discontinuous run of messages with a hole in
    // the middle. `loadNewerMessages()` is the right tool for closing
    // that gap — it pages forward 50 at a time until `has_more` flips
    // false, at which point `_hasNewerMessages` becomes false and the
    // poll path resumes its normal incremental-tail role.
    if (this._hasNewerMessages) return;

    try {
      // Find the newest non-temporary message ID for cursor
      let afterId: string | undefined;
      for (let i = this._messages.length - 1; i >= 0; i--) {
        const id = this._messages[i].id;
        if (!id.startsWith('rt_') && !id.startsWith('optimistic_')) {
          afterId = id;
          break;
        }
      }

      const msg: Record<string, unknown> = {
        type: 'meshcore_chat/get_stored_messages',
        entity_id: entityId,
        limit: 50,
      };
      if (afterId) msg.after = afterId;

      const result = await this._hass.callWS<{
        messages: StoredMessage[];
        has_more: boolean;
        hidden_count?: number;
      }>(msg);
      this._takeHiddenCount(result);

      if (result.messages.length === 0) {
        this._error = null;
        this._retryCount = 0;
        return;
      }

      const fetched = result.messages.map(toClientMessage);

      // Deduplicate and append
      const existingIds = new Set(this._messages.map((m) => m.id));
      const newMessages = fetched.filter((m) => !existingIds.has(m.id));

      if (newMessages.length > 0) {
        // Remove any rt_ versions of these messages
        const newBaseIds = new Set(newMessages.map((m) => m.id));
        this._messages = this._messages.filter(
          (m) => !m.id.startsWith('rt_') || !newBaseIds.has(m.id.substring(3))
        );
        // Remove matched optimistic messages
        this._messages = this._messages.filter((m) => {
          if (!m.id.startsWith('optimistic_')) return true;
          return !newMessages.some((f) => f.sender === m.sender && f.text === m.text);
        });

        this._messages = [...this._messages, ...newMessages];
        this._messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

        // Enforce max_messages limit
        const maxMessages = this._config.max_messages ?? 500;
        if (this._messages.length > maxMessages) {
          this._messages = this._messages.slice(-maxMessages);
          this._hasOlderMessages = true;
        }

        this._notify();
      }

      this._error = null;
      this._retryCount = 0;
    } catch {
      // Don't overwrite error state on poll failures — initial fetch errors are more important
      this._retryCount++;
    }
  }

  /**
   * Start background polling. Uses 30s interval (real-time events handle
   * instant display, polling is an incremental consistency check).
   */
  private _startPolling(entityId: string): void {
    const schedulePoll = () => {
      if (!this._active) return;

      const interval =
        this._retryCount >= FETCH_MAX_RETRIES ? ERROR_POLL_INTERVAL_MS : POLL_INTERVAL_MS;

      this._pollTimer = setTimeout(async () => {
        if (!this._active) return;
        try {
          await this._pollFetch(entityId);
        } catch {
          // _pollFetch has its own error handling
        }
        schedulePoll();
      }, interval);
    };

    schedulePoll();
  }

  /**
   * Stop all real-time updates and polling.
   */
  private _stopUpdates(): void {
    this._realtimeGeneration++;
    if (this._pollTimer) {
      clearTimeout(this._pollTimer);
      this._pollTimer = null;
    }
    for (const unsub of this._realtimeSubscriptions) {
      unsub();
    }
    this._realtimeSubscriptions = [];
  }

  /**
   * Notify the panel that state changed.
   */
  private _notify(): void {
    if (this._onChange) {
      this._onChange();
    }
  }
}
