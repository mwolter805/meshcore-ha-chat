import { LitElement, html, ReactiveController, ReactiveControllerHost, TemplateResult } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * Chat sort order
 */
export const CHAT_SORT_ORDER = {
  RECENT: 'recent',
  DEVICE: 'device',
} as const;

export type ChatSortOrder = (typeof CHAT_SORT_ORDER)[keyof typeof CHAT_SORT_ORDER];



/**
 * Setting types
 */

export interface ChatSettingsData {
  sortOrder: ChatSortOrder;
  // Example future settings:
  // showTimestamps: boolean;
  // compactMode: boolean;
}

/**
 * Schema definitions for auto-generating UI controls
 */
type SettingFieldType = 'select' | 'boolean' | 'text' | 'number';

interface BaseSettingSchema<K extends keyof ChatSettingsData> {
  key: K;
  label: string;
  description?: string;
  defaultValue: ChatSettingsData[K];
  type: SettingFieldType;
}

interface SelectSettingSchema<K extends keyof ChatSettingsData> extends BaseSettingSchema<K> {
  type: 'select';
  options: Array<{ label: string; value: ChatSettingsData[K] }>;
}

interface BooleanSettingSchema<K extends keyof ChatSettingsData> extends BaseSettingSchema<K> {
  type: 'boolean';
}

interface InputSettingSchema<K extends keyof ChatSettingsData> extends BaseSettingSchema<K> {
  type: 'text' | 'number';
  placeholder?: string;
}

export type SettingSchemaItem =
  | SelectSettingSchema<any>
  | BooleanSettingSchema<any>
  | InputSettingSchema<any>;

/**
 * Register settings here — UI and storage defaults derive automatically from this list
 */
export const SETTINGS_SCHEMA: SettingSchemaItem[] = [
  {
    key: 'sortOrder',
    type: 'select',
    label: 'Chat Sort Order',
    description: 'Choose how conversations are ordered in the conversation list.',
    defaultValue: 'recent',
    options: [
      { label: 'Latest Message (Default)', value: CHAT_SORT_ORDER.RECENT },
      { label: 'Device Order', value: CHAT_SORT_ORDER.DEVICE },
    ],
  },
  // To add a future toggle, add an object like this:
  // {
  //   key: 'sampleSetting',
  //   type: 'boolean',
  //   label: 'Sample Setting example',
  //   description: 'A sample setting description.',
  //   defaultValue: false,
  // },
];

const STORAGE_KEY = 'meshcore-ha-chat:settings';
const SETTINGS_CHANGED_EVENT = 'meshcore-settings-changed';

function getDefaultSettings(): ChatSettingsData {
  return SETTINGS_SCHEMA.reduce((acc, item) => {
    acc[item.key as keyof ChatSettingsData] = item.defaultValue;
    return acc;
  }, {} as ChatSettingsData);
}

/**
 * ReactiveController for reading/writing settings in any Lit component
 */
export class ChatSettingsController implements ReactiveController {
  private host: ReactiveControllerHost;
  private _value: ChatSettingsData;

  constructor(host: ReactiveControllerHost) {
    this.host = host;
    this._value = this._load();
    this.host.addController(this);
  }

  get value(): ChatSettingsData {
    return this._value;
  }

  update(partial: Partial<ChatSettingsData>): void {
    this._value = { ...this._value, ...partial };
    this._save();
    this.host.requestUpdate();
    window.dispatchEvent(new CustomEvent(SETTINGS_CHANGED_EVENT));
  }

  reset(): void {
    this._value = getDefaultSettings();
    this._save();
    this.host.requestUpdate();
    window.dispatchEvent(new CustomEvent(SETTINGS_CHANGED_EVENT));
  }

  hostConnected(): void {
    window.addEventListener('storage', this._handleExternalChange);
    window.addEventListener(SETTINGS_CHANGED_EVENT, this._handleExternalChange);
  }

  hostDisconnected(): void {
    window.removeEventListener('storage', this._handleExternalChange);
    window.removeEventListener(SETTINGS_CHANGED_EVENT, this._handleExternalChange);
  }

  private _load(): ChatSettingsData {
    const defaults = getDefaultSettings();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
    } catch {
      return defaults;
    }
  }

  private _save(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this._value));
    } catch (err) {
      console.warn('Failed to persist meshcore-ha-chat settings:', err);
    }
  }

  private _handleExternalChange = (): void => {
    this._value = this._load();
    this.host.requestUpdate();
  };
}

/**
 * Drop-in <meshcore-chat-settings> UI component that auto-renders SETTINGS_SCHEMA
 * This doesn't have any CSS and is rendered without a shadow root so it can
 * inherit the style of the parent object it is contained inside of.
 * Reduces complexity as this only lives on the settings page as of now.
 */
@customElement('meshcore-chat-settings')
export class MeshcoreChatSettings extends LitElement {
  @property({ type: Boolean }) open = false;

  private settings = new ChatSettingsController(this);

  // Render into parent's Shadow DOM so existing .section-row, .form-label,
  // .form-select, .form-input, and .apply-button classes apply with zero duplicated CSS
  protected createRenderRoot() {
    return this;
  }

  private _renderControl(item: SettingSchemaItem): TemplateResult {
    const currentValue = this.settings.value[item.key as keyof ChatSettingsData];

    switch (item.type) {
      case 'select':
        return html`
          <select
            class="form-select"
            .value=${String(currentValue)}
            @change=${(e: Event) => {
              const val = (e.target as HTMLSelectElement).value;
              this.settings.update({ [item.key]: val });
            }}>
            ${item.options.map(
              (opt) => html`
                <option value=${String(opt.value)} ?selected=${currentValue === opt.value}>
                  ${opt.label}
                </option>
              `
            )}
          </select>
        `;

      case 'boolean':
        return html`
          <select
            class="form-select"
            .value=${currentValue ? 'true' : 'false'}
            @change=${(e: Event) => {
              const val = (e.target as HTMLSelectElement).value === 'true';
              this.settings.update({ [item.key]: val });
            }}>
            <option value="true" ?selected=${Boolean(currentValue)}>Enabled</option>
            <option value="false" ?selected=${!currentValue}>Disabled</option>
          </select>
        `;

      case 'number':
      case 'text':
        return html`
          <input
            type=${item.type}
            class="form-input"
            placeholder=${item.placeholder ?? ''}
            .value=${String(currentValue ?? '')}
            @input=${(e: Event) => {
              const raw = (e.target as HTMLInputElement).value;
              const parsed = item.type === 'number' ? Number(raw) : raw;
              this.settings.update({ [item.key]: parsed });
            }}
          />
        `;
    }
  }

  render() {
    return html`
      ${SETTINGS_SCHEMA.map(
        (item) => html`
          <div class="section-row">
            <div class="form-group-inline">
              <label class="form-label">${item.label}</label>
              ${this._renderControl(item)}
              ${item.description
                ? html`
                    <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: 4px;">
                      ${item.description}
                    </div>
                  `
                : ''}
            </div>
          </div>
        `
      )}

      <div class="danger-zone" style="margin-top: 16px;">
        <div class="danger-zone-title">Browser Storage</div>
        <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 8px;">
          These settings apply only to this browser and take effect immediately.
        </div>
        <div style="display: flex; justify-content: flex-end;">
          <button
            type="button"
            class="danger-button"
            @click=${() => this.settings.reset()}>
            Reset to Defaults
          </button>
        </div>
      </div>
    `;
  }
}

