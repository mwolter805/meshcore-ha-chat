/**
 * The bell in an open conversation's header.
 *
 * It sets this user's notifications for the conversation: Off, Mentions
 * only or All. The first time a user turns a bell on, it asks which of
 * their Home Assistant app phones to notify; the Settings tab changes
 * that phone later.
 *
 * While the bell is on screen (the conversation is open and the browser
 * tab is visible) it also tells the server that this user is reading the
 * conversation, so its notifications stay quiet. Closing the conversation,
 * hiding the tab or losing the connection ends that.
 */
import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant } from '../types';
import {
  subscribeViewing,
  type BellLevel,
  type ConversationKind,
  type NotificationSettings,
} from '../api';
import {
  conversationKey,
  loadNotificationSettings,
  notificationSettings,
  onNotificationSettings,
  saveConversationBell,
  saveNotificationSettings,
} from '../chat/notification-settings';
import { BELL_ICON_PATH, BELL_OUTLINE_ICON_PATH } from '../utils/icons';

const LEVEL_LABELS: Record<BellLevel, string> = {
  all: 'All messages',
  mentions: 'Mentions only',
  off: 'Off',
};

@customElement('meshcore-conversation-bell')
export class ConversationBell extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ type: String }) entryId = '';
  @property({ type: String }) kind: ConversationKind = 'contact';
  @property({ type: String }) chat = '';

  @state() private _settings: NotificationSettings | null = notificationSettings();
  @state() private _open = false;
  @state() private _busy = false;
  @state() private _error = '';

  private _unlisten: (() => void) | null = null;
  private _endViewing: (() => void) | null = null;
  private _viewingGeneration = 0;
  private _viewingKey = '';

  static styles = css`
    :host { position: relative; display: inline-flex; }
    .bell {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .bell:hover { background: rgba(0, 0, 0, 0.05); color: var(--primary-text-color); }
    .bell.on { color: var(--primary-color, #03a9f4); }
    .at {
      position: absolute;
      right: 2px;
      bottom: 2px;
      font-size: 10px;
      font-weight: 700;
      line-height: 1;
      color: var(--primary-color, #03a9f4);
      background: var(--card-background-color, #fff);
      border-radius: 50%;
      padding: 0 1px;
    }
    .menu {
      position: absolute;
      top: 36px;
      right: 0;
      z-index: 10;
      min-width: 220px;
      max-width: 280px;
      padding: 8px 0;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
      font-size: 14px;
    }
    .menu-title {
      padding: 4px 16px 8px;
      font-weight: 500;
    }
    .option {
      display: flex;
      align-items: center;
      width: 100%;
      padding: 8px 16px;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .option:hover:not(:disabled) { background: rgba(0, 0, 0, 0.05); }
    .option:disabled { color: var(--disabled-text-color, #999); cursor: default; }
    /* Spacing by margin, not flex gap (ignored before Safari 14.1). */
    .check { width: 16px; margin-right: 8px; text-align: center; }
    .phone { padding: 4px 16px 8px; }
    .phone label { display: block; font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px; }
    /* Same look as the panel's shared .form-select. */
    .phone select {
      width: 100%;
      height: 39px;
      padding: 10px 12px;
      border: 1px solid var(--input-border, var(--divider-color, #e0e0e0));
      border-radius: 6px;
      background: var(--input-bg, var(--card-background-color, #fff));
      color: var(--primary-text-color);
      font-size: 13px;
      font-family: inherit;
      line-height: normal;
      box-sizing: border-box;
      outline: none;
    }
    .phone select:focus { border-color: var(--primary-color, #03a9f4); }
    .phone select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .phone select:disabled { opacity: 0.5; cursor: not-allowed; }
    .note, .error { padding: 4px 16px 8px; font-size: 12px; }
    .note { color: var(--secondary-text-color); }
    .error { color: var(--error-color, #db4437); }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    this._unlisten = onNotificationSettings((s) => { this._settings = s; });
    if (this.hass) void loadNotificationSettings(this.hass);
    document.addEventListener('visibilitychange', this._onVisibility);
    document.addEventListener('click', this._onDocumentClick, true);
    document.addEventListener('keydown', this._onKey, true);
    this._syncViewing();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._unlisten?.();
    this._unlisten = null;
    document.removeEventListener('visibilitychange', this._onVisibility);
    document.removeEventListener('click', this._onDocumentClick, true);
    document.removeEventListener('keydown', this._onKey, true);
    this._stopViewing();
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has('entryId') || changed.has('kind') || changed.has('chat') || changed.has('hass')) {
      if (changed.has('hass') && !changed.get('hass') && this.hass && !this._settings) {
        void loadNotificationSettings(this.hass);
      }
      this._syncViewing();
    }
    if (changed.has('entryId') || changed.has('kind') || changed.has('chat')) {
      this._open = false;
      this._error = '';
    }
  }

  private get _key(): string {
    return this.entryId && this.chat ? conversationKey(this.entryId, this.kind, this.chat) : '';
  }

  private get _level(): BellLevel {
    return (this._key && this._settings?.bells[this._key]) || 'off';
  }

  // ── the "reading this conversation" hold ──────────────────────────

  private _onVisibility = () => this._syncViewing();

  private _syncViewing(): void {
    const want = this.isConnected && document.visibilityState !== 'hidden' && this.hass ? this._key : '';
    if (want === this._viewingKey) return;
    this._stopViewing();
    if (!want || !this.hass) return;
    this._viewingKey = want;
    const generation = ++this._viewingGeneration;
    let request: Promise<() => void>;
    try {
      request = Promise.resolve(subscribeViewing(this.hass, this.entryId, this.kind, this.chat));
    } catch {
      return; // no connection to hold the conversation open on
    }
    request
      .then((end) => {
        if (generation === this._viewingGeneration) {
          this._endViewing = end;
        } else {
          end();
        }
      })
      .catch(() => {
        // An older backend has no notifications, or the connection dropped.
        // Forget the hold so the next change (tab shown again, another
        // conversation, a new connection) tries again.
        if (generation === this._viewingGeneration) this._viewingKey = '';
      });
  }

  private _stopViewing(): void {
    this._viewingGeneration += 1;
    this._viewingKey = '';
    const end = this._endViewing;
    this._endViewing = null;
    if (end) {
      try { end(); } catch { /* the connection already closed */ }
    }
  }

  // ── menu ──────────────────────────────────────────────────────────

  private _onDocumentClick = (e: Event) => {
    if (this._open && !e.composedPath().includes(this)) this._open = false;
  };

  private _onKey = (e: KeyboardEvent) => {
    if (this._open && e.key === 'Escape') this._open = false;
  };

  private _toggle(): void {
    this._open = !this._open;
    this._error = '';
    if (this._open && this.hass) void loadNotificationSettings(this.hass);
  }

  private async _choosePhone(e: Event): Promise<void> {
    const service = (e.target as HTMLSelectElement).value || null;
    if (!this.hass) return;
    this._busy = true;
    this._error = '';
    try {
      await saveNotificationSettings(this.hass, { service });
    } catch (err) {
      this._error = (err as { message?: string })?.message || 'Could not save the phone.';
    } finally {
      this._busy = false;
    }
  }

  private async _choose(level: BellLevel): Promise<void> {
    if (!this.hass || !this._key) return;
    this._busy = true;
    this._error = '';
    try {
      await saveConversationBell(this.hass, this.entryId, this.kind, this.chat, level);
      this._open = false;
    } catch (err) {
      this._error = (err as { message?: string })?.message || 'Could not save the notification setting.';
    } finally {
      this._busy = false;
    }
  }

  private _renderPhone(settings: NotificationSettings) {
    if (settings.phones.length === 0) {
      return html`<div class="note">To get notifications, install the Home Assistant app on your phone and sign in as this user.</div>`;
    }
    if (settings.service && settings.phones.some((p) => p.service === settings.service)) {
      return nothing;
    }
    return html`
      <div class="phone">
        <label for="phone">Send notifications to</label>
        <select id="phone" ?disabled=${this._busy} @change=${this._choosePhone}>
          <option value="" ?selected=${!settings.service}>Choose a phone…</option>
          ${settings.phones.map((p) => html`
            <option value=${p.service} ?selected=${p.service === settings.service}>${p.name}</option>`)}
        </select>
      </div>
    `;
  }

  render() {
    const settings = this._settings;
    if (!settings) return nothing;
    const level = this._level;
    const label = `Notifications: ${LEVEL_LABELS[level]}`;
    const hasPhone = !!settings.service && settings.phones.some((p) => p.service === settings.service);
    return html`
      <button
        class="bell ${level === 'off' ? '' : 'on'}"
        title=${label}
        aria-label=${label}
        aria-haspopup="menu"
        aria-expanded=${this._open ? 'true' : 'false'}
        @click=${this._toggle}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d=${level === 'all' ? BELL_ICON_PATH : BELL_OUTLINE_ICON_PATH}/></svg>
        ${level === 'mentions' ? html`<span class="at" aria-hidden="true">@</span>` : nothing}
      </button>
      ${this._open ? html`
        <div class="menu" role="menu">
          <div class="menu-title">Notify me about</div>
          ${this._renderPhone(settings)}
          ${(['all', 'mentions', 'off'] as BellLevel[]).map((choice) => html`
            <button
              class="option"
              role="menuitemradio"
              aria-checked=${choice === level ? 'true' : 'false'}
              ?disabled=${this._busy || (choice !== 'off' && !hasPhone)}
              @click=${() => this._choose(choice)}>
              <span class="check">${choice === level ? '✓' : ''}</span>${LEVEL_LABELS[choice]}
            </button>`)}
          ${this._error ? html`<div class="error" role="alert">${this._error}</div>` : nothing}
        </div>
      ` : nothing}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'meshcore-conversation-bell': ConversationBell;
  }
}
