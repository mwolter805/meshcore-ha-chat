import { LitElement, html, css, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, SpamRule } from '../types';
import { panelStyles } from '../styles';
import { deleteSpamRule, getSpamRules, saveSpamRule } from '../api';
import { subscribeRelay } from '../chat/event-relay';
import { SPAM_RULES_UPDATED_EVENT } from '../chat/message-store';

const FIELD_LABELS: Record<SpamRule['field'], string> = {
  text: 'Message text',
  sender: 'Sender name',
};

/** Why a saved rule is not used, in plain words. */
const REFUSED_LABELS: Record<string, string> = {
  too_long: 'too long',
  verbose_flag: 'uses the x flag',
  too_complex: 'repeats too much to check safely',
  total_too_complex: "too much together with this radio's other rules",
  invalid_pattern: 'not a valid pattern',
};

/**
 * "Spam filter" card on the Settings page.
 *
 * Lists the selected radio's hide rules. Everyone can see them; only
 * administrators can add, switch off, switch on or delete a rule (the
 * backend checks this too). Rules only hide messages in the panel:
 * nothing is deleted and nothing is blocked on the radio.
 */
@customElement('meshcore-spam-filter-card')
export class SpamFilterCard extends LitElement {
  @property({ type: Object }) hass?: HomeAssistant;
  /** The radio's (upstream meshcore) config entry id. */
  @property({ type: String }) entryId?: string;

  @state() private _rules: SpamRule[] = [];
  @state() private _maxRules = 50;
  @state() private _maxLength = 200;
  @state() private _loaded = false;
  @state() private _loadError: string | null = null;
  @state() private _field: SpamRule['field'] = 'text';
  @state() private _pattern = '';
  @state() private _busy = false;
  @state() private _error: string | null = null;

  private _unsub: (() => void) | null = null;
  private _subscribedFor: string | null = null;

  static styles = [
    panelStyles,
    css`
      :host {
        display: block;
      }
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
      .rule {
        display: flex;
        align-items: center;
        padding: 8px 0;
        border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }
      /* Item spacing uses margins, not flex gap (ignored before Safari 14.1
         and Chrome 84). */
      .rule > * + * { margin-left: 8px; }
      .rule-main {
        flex: 1;
        min-width: 0;
      }
      .rule-pattern {
        font-family: monospace;
        font-size: 13px;
        word-break: break-all;
        color: var(--primary-text-color);
      }
      .rule-meta {
        font-size: 11px;
        color: var(--secondary-text-color);
      }
      .rule-meta .warn {
        color: var(--error-color, #db4437);
      }
      .rule.off .rule-pattern {
        opacity: 0.55;
      }
      /* A wrapping row: each item carries 8px on its left and bottom, and
         the row pulls back by the same amount. The 12px top margin stays as
         it was, so it still merges with the hint's margin above it. */
      .add-row {
        display: flex;
        margin: 12px 0 -8px -8px;
        flex-wrap: wrap;
      }
      .add-row > * { margin: 0 0 8px 8px; }
      .add-row .form-input {
        flex: 1;
        min-width: 140px;
        font-family: monospace;
      }
      .error {
        color: var(--error-color, #db4437);
        font-size: 12px;
        margin-top: 6px;
      }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this._subscribedFor = null;
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._unsub?.();
    this._unsub = null;
    this._subscribedFor = null;
  }

  protected updated(changed: PropertyValues): void {
    if ((changed.has('entryId') || changed.has('hass')) && this.hass && this.entryId) {
      if (this._subscribedFor !== this.entryId) {
        this._subscribedFor = this.entryId;
        void this._load();
        this._subscribe(this.entryId);
      }
    }
  }

  private _subscribe(entryId: string): void {
    this._unsub?.();
    this._unsub = null;
    if (!this.hass) return;
    subscribeRelay(this.hass, [SPAM_RULES_UPDATED_EVENT], { entry_id: entryId }, (event) => {
      if (event.data.entry_id === this.entryId) void this._load();
    })
      .then((unsub) => {
        if (this._subscribedFor === entryId && this.isConnected) this._unsub = unsub;
        else unsub();
      })
      .catch(() => {
        // Older backend or no live events: the list updates after own changes.
      });
  }

  private get _isAdmin(): boolean {
    return this.hass?.user?.is_admin === true;
  }

  private async _load(): Promise<void> {
    if (!this.hass || !this.entryId) return;
    try {
      const result = await getSpamRules(this.hass, this.entryId);
      this._rules = Array.isArray(result?.rules) ? result.rules : [];
      this._maxRules = result?.limits?.max_rules ?? this._maxRules;
      this._maxLength = result?.limits?.max_pattern_length ?? this._maxLength;
      this._loadError = null;
    } catch (err) {
      this._loadError = (err as { message?: string })?.message || 'Could not load the rules.';
    } finally {
      this._loaded = true;
    }
  }

  private async _run(action: () => Promise<unknown>): Promise<boolean> {
    this._busy = true;
    this._error = null;
    try {
      await action();
      await this._load();
      return true;
    } catch (err) {
      this._error = (err as { message?: string })?.message || 'That did not work.';
      return false;
    } finally {
      this._busy = false;
    }
  }

  private async _add(): Promise<void> {
    const pattern = this._pattern.trim();
    if (!pattern || !this.hass || !this.entryId) return;
    const ok = await this._run(() =>
      saveSpamRule(this.hass!, this.entryId!, { field: this._field, pattern }),
    );
    if (ok) this._pattern = '';
  }

  private _setEnabled(rule: SpamRule, enabled: boolean): void {
    if (!this.hass || !this.entryId) return;
    void this._run(() =>
      saveSpamRule(this.hass!, this.entryId!, {
        ruleId: rule.id,
        field: rule.field,
        pattern: rule.pattern,
        enabled,
      }),
    );
  }

  private _delete(rule: SpamRule): void {
    if (!this.hass || !this.entryId) return;
    void this._run(() => deleteSpamRule(this.hass!, this.entryId!, rule.id));
  }

  private _statusText(rule: SpamRule) {
    switch (rule.status) {
      case 'active':
        return html`Hiding`;
      case 'off':
        return html`Off`;
      case 'paused':
        return html`<span class="warn">Paused: it took too long to check. Switch it on to try again.</span>`;
      case 'refused':
        return html`<span class="warn">Not used: ${REFUSED_LABELS[rule.refused_reason ?? ''] ?? 'refused'}</span>`;
      default:
        return nothing;
    }
  }

  private _renderRule(rule: SpamRule) {
    const on = rule.status === 'active';
    return html`
      <div class="rule ${on ? '' : 'off'}">
        <div class="rule-main">
          <div class="rule-pattern">${rule.pattern}</div>
          <div class="rule-meta">${FIELD_LABELS[rule.field]} · ${this._statusText(rule)}</div>
        </div>
        ${this._isAdmin
          ? html`
              <button class="dialog-button" ?disabled=${this._busy}
                @click=${() => this._setEnabled(rule, !on)}>
                ${on ? 'Switch off' : 'Switch on'}
              </button>
              <button class="dialog-button" ?disabled=${this._busy}
                aria-label="Delete rule ${rule.pattern}"
                @click=${() => this._delete(rule)}>Delete</button>
            `
          : nothing}
      </div>
    `;
  }

  render() {
    const full = this._rules.length >= this._maxRules;
    return html`
      <div class="device-section">
        <div class="card-title">Spam filter</div>
        <div class="hint">
          Hide messages on this radio whose text or sender name matches a
          pattern (a regular expression; capital letters do not matter).
          Nothing is deleted: switch a rule off or delete it to see the
          messages again. Your own messages are never hidden.
        </div>
        ${this._loadError ? html`<div class="error">${this._loadError}</div>` : nothing}
        ${this._loaded && !this._loadError && this._rules.length === 0
          ? html`<div class="hint">No rules yet.</div>`
          : nothing}
        ${this._rules.map((r) => this._renderRule(r))}
        ${this._isAdmin
          ? html`
              <div class="add-row">
                <select class="form-select" aria-label="What the rule checks"
                  .value=${this._field}
                  @change=${(e: Event) => {
                    this._field = (e.target as HTMLSelectElement).value === 'sender' ? 'sender' : 'text';
                  }}>
                  <option value="text" ?selected=${this._field === 'text'}>${FIELD_LABELS.text}</option>
                  <option value="sender" ?selected=${this._field === 'sender'}>${FIELD_LABELS.sender}</option>
                </select>
                <input class="form-input" type="text" aria-label="Pattern"
                  placeholder="for example: free crypto|airdrop"
                  maxlength=${this._maxLength}
                  .value=${this._pattern}
                  ?disabled=${full}
                  @input=${(e: Event) => { this._pattern = (e.target as HTMLInputElement).value; }}
                  @keydown=${(e: KeyboardEvent) => { if (e.key === 'Enter') void this._add(); }} />
                <button class="apply-button" ?disabled=${this._busy || full || !this._pattern.trim()}
                  @click=${() => this._add()}>Add rule</button>
              </div>
              <div class="hint" style="margin-top: 6px;">
                ${this._rules.length} of ${this._maxRules} rules.
              </div>
              ${this._error ? html`<div class="error" role="alert">${this._error}</div>` : nothing}
            `
          : html`<div class="hint">Only administrators can change these rules.</div>`}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'meshcore-spam-filter-card': SpamFilterCard;
  }
}
