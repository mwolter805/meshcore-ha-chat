import { LitElement, html, css, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { HomeAssistant, PanelConfig, ManagedDevice } from '../types';
import {
  getManagedDevices, getSpamFilter, setSpamFilter, getRepeaterFilters,
  getSpamFilterLog, clearSpamFilterLog, getSpamLearning, setSpamLearning, trainSpamLearning,
  type SpamFilterRule, type RepeaterFilterSnapshot, type SpamFilterLogEntry, type SpamLearningConfig,
} from '../api';
import { panelStyles } from '../styles';

@customElement('meshcore-filters-page')
export class FiltersPage extends LitElement {
  @property({ type: Object }) hass?: HomeAssistant;
  @property({ type: Object }) config?: PanelConfig;

  @state() private _enabled = false;
  @state() private _rules: SpamFilterRule[] = [];
  @state() private _filteredCount = 0;
  @state() private _logEntries: SpamFilterLogEntry[] = [];
  @state() private _loadingLog = false;
  @state() private _learning: SpamLearningConfig | null = null;
  @state() private _learningText = '';
  @state() private _learningLabel: 'spam' | 'legitimate' = 'spam';
  @state() private _savingLearning = false;
  @state() private _repeaters: ManagedDevice[] = [];
  @state() private _target = '';
  @state() private _snapshot: RepeaterFilterSnapshot | null = null;
  @state() private _loading = true;
  @state() private _saving = false;
  @state() private _loadingRepeater = false;
  @state() private _error = '';
  @state() private _status = '';
  @state() private _newField: SpamFilterRule['field'] = 'sender';
  @state() private _newAction: SpamFilterRule['action'] = 'block';
  @state() private _newPattern = '';

  static styles = [panelStyles, css`
    :host { display:block; flex:1 1 auto; min-width:0; min-height:0; height:auto; overflow-y:auto; overflow-x:hidden; overscroll-behavior:contain; }
    .wrap { max-width:1100px; margin:0 auto; padding:20px; box-sizing:border-box; }
    .section { background:var(--card-background-color); border:1px solid var(--divider-color); border-radius:12px; padding:18px; margin-bottom:16px; }
    h2 { margin:0 0 8px; font-size:18px; }
    .muted { color:var(--secondary-text-color); font-size:13px; line-height:1.5; }
    .toolbar, .form-row { display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-top:14px; }
    button { border:0; border-radius:8px; padding:9px 13px; background:var(--primary-color); color:white; cursor:pointer; font:inherit; }
    button.secondary { background:var(--secondary-background-color); color:var(--primary-text-color); border:1px solid var(--divider-color); }
    button.danger { background:var(--error-color); }
    button:disabled { opacity:.5; cursor:default; }
    input, select { min-width:0; padding:9px 10px; border:1px solid var(--divider-color); border-radius:7px; background:var(--input-fill-color, var(--card-background-color)); color:var(--primary-text-color); font:inherit; }
    input.pattern { flex:1; min-width:220px; }
    .rule { display:grid; grid-template-columns:90px 90px minmax(150px,1fr) auto; gap:10px; align-items:center; padding:10px 0; border-top:1px solid var(--divider-color); }
    .rule code, code { overflow-wrap:anywhere; white-space:pre-wrap; }
    .rule button { padding:6px 9px; }
    .status { margin-top:10px; color:var(--secondary-text-color); font-size:13px; }
    .error { color:var(--error-color); }
    .snapshot { margin-top:14px; }
    .log-entry { border-top:1px solid var(--divider-color); padding:12px 0; }
    .log-meta { display:flex; flex-wrap:wrap; gap:8px 14px; color:var(--secondary-text-color); font-size:12px; }
    .log-message { margin:7px 0 0; white-space:pre-wrap; overflow-wrap:anywhere; }
    .rule-card { border-top:1px solid var(--divider-color); padding:12px 0; }
    .rule-head { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
    .index { color:var(--secondary-text-color); font-variant-numeric:tabular-nums; }
    pre { white-space:pre-wrap; overflow-wrap:anywhere; background:var(--secondary-background-color); padding:10px; border-radius:7px; font-size:12px; }
    @media(max-width:600px) { .wrap{padding:12px}.rule{grid-template-columns:1fr 1fr}.rule code{grid-column:1/-1}.rule button{grid-column:2} }
  `];

  connectedCallback(): void {
    super.connectedCallback();
    void this._load();
  }

  private async _load(): Promise<void> {
    if (!this.hass) return;
    this._loading = true;
    this._error = '';
    try {
      const [filter, devices, learning] = await Promise.all([
        getSpamFilter(this.hass), getManagedDevices(this.hass, this.config?.entry_id), getSpamLearning(this.hass),
      ]);
      this._enabled = filter.enabled;
      this._rules = filter.rules || [];
      this._filteredCount = filter.filtered_count || 0;
      this._learning = learning;
      this._repeaters = devices.repeaters || [];
      await this._loadLog();
      if (!this._target && this._repeaters.length) this._target = this._repeaters[0].pubkey_prefix;
    } catch (error) {
      this._error = this._errorText(error);
    } finally {
      this._loading = false;
    }
  }

  private async _loadLog(): Promise<void> {
    if (!this.hass) return;
    this._loadingLog = true;
    try {
      const result = await getSpamFilterLog(this.hass);
      this._logEntries = result.entries || [];
    } catch (error) {
      this._error = this._errorText(error);
    } finally {
      this._loadingLog = false;
    }
  }

  private async _clearLog(): Promise<void> {
    if (!this.hass) return;
    this._loadingLog = true;
    try {
      const result = await clearSpamFilterLog(this.hass);
      this._logEntries = result.entries || [];
    } catch (error) {
      this._error = this._errorText(error);
    } finally {
      this._loadingLog = false;
    }
  }

  private _errorText(error: unknown): string {
    const e = error as { message?: string };
    return e?.message || String(error);
  }

  private _addRule(): void {
    const pattern = this._newPattern.trim();
    if (!pattern) return;
    this._rules = [...this._rules, {
      id: `local-${Date.now()}`, enabled: true, field: this._newField,
      action: this._newAction, pattern,
    }];
    this._newPattern = '';
  }

  private _updateRule(index: number, patch: Partial<SpamFilterRule>): void {
    this._rules = this._rules.map((rule, i) => i === index ? { ...rule, ...patch } : rule);
  }

  private _moveRule(index: number, offset: -1 | 1): void {
    const next = index + offset;
    if (next < 0 || next >= this._rules.length) return;
    const rules = [...this._rules];
    [rules[index], rules[next]] = [rules[next], rules[index]];
    this._rules = rules;
  }

  private async _save(): Promise<void> {
    if (!this.hass) return;
    this._saving = true;
    this._error = '';
    this._status = '';
    try {
      const result = await setSpamFilter(this.hass, this._enabled, this._rules);
      this._enabled = result.enabled;
      this._rules = result.rules;
      this._filteredCount = result.filtered_count;
      this._status = 'Spam-filter settings saved.';
    } catch (error) {
      this._error = this._errorText(error);
    } finally {
      this._saving = false;
    }
  }

  private async _saveLearning(): Promise<void> {
    if (!this.hass || !this._learning) return;
    this._savingLearning = true;
    try {
      this._learning = await setSpamLearning(
        this.hass, this._learning.enabled, this._learning.mode, this._learning.threshold,
      );
      this._status = 'Learning settings saved.';
    } catch (error) { this._error = this._errorText(error); }
    finally { this._savingLearning = false; }
  }

  private async _train(text = this._learningText, label = this._learningLabel): Promise<void> {
    if (!this.hass || !text.trim()) return;
    try {
      this._learning = await trainSpamLearning(this.hass, text.trim(), label);
      this._learningText = '';
      this._status = `Added ${label} training example.`;
    } catch (error) { this._error = this._errorText(error); }
  }

  private async _refreshRepeater(): Promise<void> {
    if (!this.hass || !this._target) return;
    this._loadingRepeater = true;
    this._error = '';
    this._snapshot = null;
    try {
      this._snapshot = await getRepeaterFilters(this.hass, this._target, this.config?.entry_id);
    } catch (error) {
      this._error = this._errorText(error);
    } finally {
      this._loadingRepeater = false;
    }
  }

  render() {
    if (this._loading) return html`<div class="wrap"><p>Loading filter settings…</p></div>`;
    return html`
      <div class="wrap">
        <section class="section">
          <h2>Home Assistant chat spam filter</h2>
          <p class="muted">These rules affect incoming messages displayed and archived by this integration. They do not change what your repeater forwards over the mesh. Rules are evaluated from top to bottom; the first matching rule decides whether a message is blocked or allowed.</p>
          <label class="toolbar"><input type="checkbox" .checked=${this._enabled} @change=${(e: Event) => { this._enabled = (e.target as HTMLInputElement).checked; }}> Enable local spam filtering</label>
          <div class="status">Messages blocked this Home Assistant session: ${this._filteredCount}</div>
          ${this._rules.map((rule, index) => html`
            <div class="rule">
              <label><input type="checkbox" .checked=${rule.enabled} @change=${(e: Event) => this._updateRule(index, { enabled: (e.target as HTMLInputElement).checked })}> Enabled</label>
              <select .value=${rule.action} @change=${(e: Event) => this._updateRule(index, { action: (e.target as HTMLSelectElement).value as SpamFilterRule['action'] })}>
                <option value="block">Block</option><option value="allow">Allow</option>
              </select>
              <div>
                <select .value=${rule.field} @change=${(e: Event) => this._updateRule(index, { field: (e.target as HTMLSelectElement).value as SpamFilterRule['field'] })}>
                  <option value="sender">Sender</option><option value="text">Message text</option><option value="channel">Channel</option>
                </select>
                <input class="pattern" aria-label="Regex pattern" .value=${rule.pattern} @input=${(e: Event) => this._updateRule(index, { pattern: (e.target as HTMLInputElement).value })}>
              </div>
              <div class="toolbar">
                <button class="secondary" ?disabled=${index === 0} @click=${() => this._moveRule(index, -1)}>↑</button>
                <button class="secondary" ?disabled=${index === this._rules.length - 1} @click=${() => this._moveRule(index, 1)}>↓</button>
                <button class="danger" @click=${() => { this._rules = this._rules.filter((_, i) => i !== index); }}>Remove</button>
              </div>
            </div>
          `)}
          <div class="form-row">
            <select .value=${this._newField} @change=${(e: Event) => this._newField = (e.target as HTMLSelectElement).value as SpamFilterRule['field']}>
              <option value="sender">Sender</option><option value="text">Message text</option><option value="channel">Channel</option>
            </select>
            <select .value=${this._newAction} @change=${(e: Event) => this._newAction = (e.target as HTMLSelectElement).value as SpamFilterRule['action']}>
              <option value="block">Block</option><option value="allow">Allow</option>
            </select>
            <input class="pattern" placeholder="Regex pattern, e.g. ^SpamBot$" .value=${this._newPattern} @input=${(e: Event) => this._newPattern = (e.target as HTMLInputElement).value} @keydown=${(e: KeyboardEvent) => { if (e.key === 'Enter') this._addRule(); }}>
            <button class="secondary" @click=${this._addRule}>Add rule</button>
          </div>
          <div class="toolbar"><button @click=${this._save} ?disabled=${this._saving}>${this._saving ? 'Saving…' : 'Save spam-filter settings'}</button></div>
        </section>

        <section class="section">
          <h2>Local intelligent spam learning</h2>
          <p class="muted">This classifier runs entirely inside Home Assistant. Training examples and settings are stored locally; no message content is sent to a cloud service. It learns only from examples you explicitly label.</p>
          ${this._learning ? html`
            <div class="status">${this._learning.spam_examples} spam examples · ${this._learning.legitimate_examples} legitimate examples · ${this._learning.analyzed_count} messages analysed this session · ${this._learning.blocked_count} learned blocks</div>
            <label class="toolbar"><input type="checkbox" .checked=${this._learning.enabled} @change=${(e: Event) => { this._learning = { ...this._learning!, enabled: (e.target as HTMLInputElement).checked }; }}> Enable learning engine</label>
            <div class="form-row">
              <label>Mode <select .value=${this._learning.mode} @change=${(e: Event) => { this._learning = { ...this._learning!, mode: (e.target as HTMLSelectElement).value as 'observe' | 'block' }; }}><option value="observe">Observe only (recommended initially)</option><option value="block" ?disabled=${!this._learning.ready}>Block high-confidence spam</option></select></label>
              <label>Block threshold <select .value=${String(this._learning.threshold)} @change=${(e: Event) => { this._learning = { ...this._learning!, threshold: Number((e.target as HTMLSelectElement).value) }; }}><option value="0.90">90%</option><option value="0.95">95%</option><option value="0.98">98%</option><option value="0.99">99%</option></select></label>
              <button @click=${this._saveLearning} ?disabled=${this._savingLearning}>${this._savingLearning ? 'Saving…' : 'Save learning settings'}</button>
            </div>
            <p class="status">${this._learning.ready ? 'The model has enough examples to begin evaluating messages.' : 'Add at least 5 spam and 5 legitimate examples before the model can classify messages. More examples will improve accuracy.'} ${this._learning.mode === 'block' && !this._learning.ready ? 'Blocking remains unavailable until training is sufficient.' : ''}</p>
            <div class="form-row">
              <select .value=${this._learningLabel} @change=${(e: Event) => this._learningLabel = (e.target as HTMLSelectElement).value as 'spam' | 'legitimate'}><option value="spam">This is spam</option><option value="legitimate">This is legitimate</option></select>
              <input class="pattern" maxlength="2048" placeholder="Paste a message to teach the classifier…" .value=${this._learningText} @input=${(e: Event) => this._learningText = (e.target as HTMLInputElement).value} @keydown=${(e: KeyboardEvent) => { if (e.key === 'Enter') void this._train(); }}>
              <button class="secondary" @click=${() => this._train()} ?disabled=${!this._learningText.trim()}>Teach classifier</button>
            </div>
          ` : html`<p class="status">Loading learning engine…</p>`}
        </section>

        <section class="section">
          <h2>Blocked-message activity</h2>
          <p class="muted">Recent messages suppressed by the Home Assistant spam filter. The log is held in memory, clears when Home Assistant restarts, and keeps the latest 250 matches.</p>
          <div class="toolbar">
            <strong>${this._logEntries.length} logged ${this._logEntries.length === 1 ? 'message' : 'messages'}</strong>
            <button class="secondary" @click=${this._loadLog} ?disabled=${this._loadingLog}>${this._loadingLog ? 'Loading…' : 'Refresh log'}</button>
            <button class="danger" @click=${this._clearLog} ?disabled=${this._loadingLog || this._logEntries.length === 0}>Clear log</button>
          </div>
          ${this._logEntries.length === 0 ? html`<p class="status">No blocked messages recorded yet.</p>` : this._logEntries.map(entry => html`
            <div class="log-entry">
              <div class="log-meta">
                <span>${new Date(entry.timestamp).toLocaleString()}</span>
                <strong>${entry.sender || 'Unknown sender'}</strong>
                ${entry.channel ? html`<span>Channel: ${entry.channel}</span>` : nothing}
                <span>Matched ${entry.field}: <code>${entry.pattern}</code></span>
                <span>${entry.source === 'learned' ? `Learned classifier · ${Math.round((entry.score || 0) * 100)}% confidence` : `Regex rule: ${entry.rule_id}`}</span>
              </div>
              <p class="log-message">${entry.message || '(empty message)'}</p>
              <div class="toolbar"><button class="secondary" @click=${() => this._train(entry.message, 'spam')}>Teach as spam</button><button class="secondary" @click=${() => this._train(entry.message, 'legitimate')}>Teach as legitimate</button></div>
            </div>
          `)}
        </section>

        <section class="section">
          <h2>Repeater firmware filters</h2>
          <p class="muted">Read-only view of the J. Hubert repeater-filter firmware configuration. This reads the repeater's own rules using its remote CLI; it does not edit them. The repeater must be a managed device and reachable, and its admin password must be configured in MeshCore Chat if required.</p>
          <div class="form-row">
            <select .value=${this._target} @change=${(e: Event) => { this._target = (e.target as HTMLSelectElement).value; this._snapshot = null; }}>
              ${this._repeaters.map(r => html`<option value=${r.pubkey_prefix}>${r.name} (${r.pubkey_prefix})</option>`)}
            </select>
            <button @click=${this._refreshRepeater} ?disabled=${this._loadingRepeater || !this._target}>${this._loadingRepeater ? 'Reading…' : 'Refresh repeater filters'}</button>
          </div>
          ${this._repeaters.length === 0 ? html`<p class="status">No managed repeaters found.</p>` : nothing}
          ${this._snapshot ? html`
            <div class="snapshot">
              <div><strong>Filter status</strong><pre>${this._snapshot.status}</pre></div>
              <div><strong>Filter statistics</strong><pre>${this._snapshot.stats}</pre></div>
              <h3>Rules (${this._snapshot.rules.length})</h3>
              ${this._snapshot.rules.map(rule => html`
                <div class="rule-card">
                  <div class="rule-head"><strong>Rule ${rule.index}</strong><span>${rule.summary}</span></div>
                  <pre>${rule.detail || rule.detail_error || 'No detailed response returned.'}</pre>
                </div>
              `)}
              <div class="status">Retrieved ${new Date(this._snapshot.retrieved_at).toLocaleString()} · Read-only</div>
            </div>
          ` : nothing}
        </section>
        ${this._error ? html`<p class="error">${this._error}</p>` : nothing}
        ${this._status ? html`<p class="status">${this._status}</p>` : nothing}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap { 'meshcore-filters-page': FiltersPage; }
}
