/**
 * Settings tab card: where this user's conversation notifications go and
 * how much they show. The bells themselves are set in each conversation's
 * header. Saved on the server for this Home Assistant user, so every
 * browser and phone shows the same choice.
 */
import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant } from '../types';
import { panelStyles } from '../styles';
import type { NotificationSettings } from '../api';
import {
  loadNotificationSettings,
  notificationSettings,
  onNotificationSettings,
  saveNotificationSettings,
} from '../chat/notification-settings';

@customElement('meshcore-notifications-card')
export class NotificationsCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;

  @state() private _settings: NotificationSettings | null = notificationSettings();
  @state() private _loaded = false;
  @state() private _busy = false;
  @state() private _error = '';

  private _unlisten: (() => void) | null = null;

  static styles = [
    panelStyles,
    css`
      :host { display: block; }
      .device-section {
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 12px;
        padding: 20px;
      }
      .card-title {
        font-size: 15px;
        font-weight: 600;
        color: var(--primary-text-color);
        margin-bottom: 8px;
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 12px;
        line-height: 1.4;
      }
      .row { margin-bottom: 12px; }
      .row label.title {
        display: block;
        font-size: 13px;
        color: var(--primary-text-color);
        margin-bottom: 4px;
      }
      .row select { width: 100%; max-width: 320px; font: inherit; padding: 4px; }
      .check { display: flex; align-items: flex-start; font-size: 13px; }
      .check input { margin: 2px 8px 0 0; }
      .error { color: var(--error-color, #db4437); font-size: 12px; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this._unlisten = onNotificationSettings((s) => { this._settings = s; this._loaded = true; });
    if (this.hass) {
      void loadNotificationSettings(this.hass).then(() => { this._loaded = true; });
    }
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._unlisten?.();
    this._unlisten = null;
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has('hass') && !changed.get('hass') && this.hass && !this._loaded) {
      void loadNotificationSettings(this.hass).then(() => { this._loaded = true; });
    }
  }

  private async _save(change: { service?: string | null; senderOnly?: boolean }): Promise<void> {
    if (!this.hass) return;
    this._busy = true;
    this._error = '';
    try {
      await saveNotificationSettings(this.hass, change);
    } catch (err) {
      this._error = (err as { message?: string })?.message || 'Could not save.';
    } finally {
      this._busy = false;
    }
  }

  render() {
    const s = this._settings;
    // An older Chat backend has no notifications: show nothing.
    if (!s) return nothing;
    const bellCount = Object.keys(s.bells).length;
    return html`
      <div class="device-section">
        <div class="card-title">Notifications</div>
        <div class="hint">
          Tap the bell in a conversation to be notified about its new
          messages: all of them, or only messages that mention this radio.
          These settings are yours and are saved in Home Assistant, so they
          work while this page is closed. You are not notified about a
          conversation you have open on screen.
        </div>
        ${s.phones.length === 0 ? html`
          <div class="hint">
            No phone yet. Install the Home Assistant app on your phone and
            sign in as this user; it then shows up here.
          </div>
        ` : html`
          <div class="row">
            <label class="title" for="notify-phone">Send notifications to</label>
            <select id="notify-phone" ?disabled=${this._busy}
              @change=${(e: Event) => this._save({ service: (e.target as HTMLSelectElement).value || null })}>
              <option value="" ?selected=${!s.service}>No phone (notifications off)</option>
              ${s.phones.map((p) => html`
                <option value=${p.service} ?selected=${p.service === s.service}>${p.name}</option>`)}
            </select>
          </div>
        `}
        <div class="row">
          <label class="check">
            <input type="checkbox" .checked=${s.sender_only} ?disabled=${this._busy}
              @change=${(e: Event) => this._save({ senderOnly: (e.target as HTMLInputElement).checked })}>
            <span>Hide the message text: show only "New message from" and the sender's name.</span>
          </label>
        </div>
        <div class="hint">
          ${bellCount === 0
            ? 'No conversation has its bell on.'
            : `${bellCount} conversation${bellCount === 1 ? ' has its' : 's have their'} bell on.`}
        </div>
        ${this._error ? html`<div class="error" role="alert">${this._error}</div>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'meshcore-notifications-card': NotificationsCard;
  }
}
