import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { Contact, ManagedDevice } from '../types';

@customElement('meshcore-node-card')
export class NodeCard extends LitElement {
  @property({ type: Object }) node?: Contact | ManagedDevice;
  @property({ type: Boolean }) selected = false;

  static styles = css`
    :host { display: block; }

    .node-card {
      display: flex;
      flex-direction: column;
      padding: 12px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s;
      background: var(--card-background-color, #fff);
    }

    .node-card:hover {
      background: rgba(0, 0, 0, 0.02);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    }

    .node-card.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      border-color: var(--primary-color, #03a9f4);
    }

    /* Item spacing in this file uses margins, not flex gap (ignored before
       Safari 14.1 and Chrome 84). The meta row keeps its own 8px on top of
       the 12px between card rows. */
    .node-card > * + * { margin-top: 12px; }
    .node-card > .node-meta { margin-top: 20px; }

    .node-header { display: flex; align-items: flex-start; }
    .node-header > * + * { margin-left: 12px; }

    .node-avatar {
      width: 48px; height: 48px; border-radius: 50%;
      background: var(--primary-color, #03a9f4); color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-weight: 600; font-size: 20px; flex-shrink: 0;
    }

    .node-avatar.repeater { background: var(--repeater-color-bg); }
    .node-avatar.room-server { background: var(--room-server-color-bg); }
    .node-avatar.sensor { background: var(--sensor-color-bg); }
    .node-avatar.client { background: var(--client-color-bg); }

    .node-info { flex: 1; overflow: hidden; }

    .node-name {
      font-size: 14px; font-weight: 500; color: var(--primary-text-color);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }

    .node-prefix {
      font-size: 12px; color: var(--secondary-text-color, #727272);
      font-family: monospace; margin-top: 2px;
    }

    .node-type-label {
      font-size: 11px; font-weight: 600; color: #fff;
      background: var(--primary-color, #03a9f4);
      padding: 2px 6px; border-radius: 4px;
      margin-top: 4px; display: inline-block;
    }

    .node-type-label.repeater { background: var(--repeater-color-bg); }
    .node-type-label.room-server { background: var(--room-server-color-bg); }
    .node-type-label.sensor { background: var(--sensor-color-bg); }
    .node-type-label.client { background: var(--client-color-bg); }

    .node-meta {
      display: flex; margin-top: 8px; padding-top: 8px;
      border-top: 1px solid var(--divider-color, #e0e0e0);
      font-size: 11px; color: var(--secondary-text-color, #727272);
    }
    .node-meta > * + * { margin-left: 12px; }

    .meta-item { display: flex; align-items: center; }
    .meta-item > * + * { margin-left: 4px; }

    .node-actions { display: flex; }
    .node-actions > * + * { margin-left: 6px; }

    .action-btn {
      padding: 4px 8px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px; background: transparent;
      color: var(--primary-text-color);
      font-size: 11px; font-weight: 500;
      cursor: pointer; transition: all 0.15s;
    }

    .action-btn:hover {
      background: var(--primary-color, #03a9f4);
      color: #fff;
      border-color: var(--primary-color, #03a9f4);
    }

    .action-btn.danger {
      color: var(--error-color, #db4437);
      border-color: rgba(219, 68, 55, 0.3);
    }

    .action-btn.danger:hover {
      background: var(--error-color, #db4437);
      color: #fff;
      border-color: var(--error-color, #db4437);
    }

    .location-indicator {
      display: inline-flex; align-items: center;
      padding: 2px 4px; background: rgba(0, 0, 0, 0.05);
      border-radius: 3px; font-size: 10px;
    }

    .route-info {
      font-size: 10px; color: var(--secondary-text-color, #727272);
      font-family: monospace;
    }
  `;

  render() {
    if (!this.node) return html``;

    const isContact = 'adv_name' in this.node;
    const isRepeater = isContact ? (this.node as Contact).type === 2 : (this.node as ManagedDevice).type === 'repeater';
    const isRoomServer = isContact && (this.node as Contact).type === 3;
    const isClient = isContact ? (this.node as Contact).type === 1 : (this.node as ManagedDevice).type === 'client';
    const isSensor = isContact && (this.node as Contact).type === 4;

    const name = isContact ? (this.node as Contact).adv_name : (this.node as ManagedDevice).name;
    const prefix = isContact ? (this.node as Contact).pubkey_prefix : (this.node as ManagedDevice).pubkey_prefix;
    const lastHeard = isContact ? (this.node as Contact).last_advert : undefined;

    let avatarSvg = html`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>`;
    let typeLabel = 'Contact';
    let typeClass = '';

    if (isRepeater) { avatarSvg = html`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 5c-3.87 0-7 3.13-7 7h2c0-2.76 2.24-5 5-5s5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4C5.93 1 1 5.93 1 12h2c0-4.97 4.03-9 9-9s9 4.03 9 9h2c0-6.07-4.93-11-11-11zm0 8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>`; typeLabel = 'Repeater'; typeClass = 'repeater'; }
    else if (isRoomServer) { avatarSvg = html`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>`; typeLabel = 'Room Server'; typeClass = 'room-server'; }
    else if (isSensor) { avatarSvg = html`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>`; typeLabel = 'Sensor'; typeClass = 'sensor'; }
    else if (isClient) { avatarSvg = html`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>`; typeLabel = 'Client'; typeClass = 'client'; }

    const hasLocation = isContact && ((this.node as Contact).adv_lat !== 0 || (this.node as Contact).adv_lon !== 0);
    const lastHeardTime = lastHeard ? new Date(lastHeard * 1000).toLocaleTimeString() : 'Unknown';

    return html`
      <div class=${this.selected ? 'node-card selected' : 'node-card'}>
        <div class="node-header">
          <div class=${`node-avatar ${typeClass}`}>${avatarSvg}</div>
          <div class="node-info">
            <div class="node-name">${name}</div>
            <div class="node-prefix">${prefix}</div>
            <div class=${`node-type-label ${typeClass}`}>${typeLabel}</div>
          </div>
        </div>

        <div class="node-meta">
          ${lastHeard ? html`<div class="meta-item"><span><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px;"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg></span><span>${lastHeardTime}</span></div>` : html``}
          ${hasLocation ? html`<div class="location-indicator"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 4px;"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>${(this.node as Contact).adv_lat.toFixed(3)}, ${(this.node as Contact).adv_lon.toFixed(3)}</div>` : html``}
          ${isContact && (this.node as Contact).out_path ? html`<div class="route-info">Route: ${(this.node as Contact).out_path.substring(0, 12)}...</div>` : html``}
        </div>

        <div class="node-actions">
          ${isContact ? html`
            <button class="action-btn" @click=${(e: Event) => { e.stopPropagation(); this._dispatch('node-message'); }}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 4px;"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>Message</button>
          ` : html``}
          ${isRepeater ? html`
            <button class="action-btn" @click=${(e: Event) => { e.stopPropagation(); this._dispatch('node-telemetry'); }}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="vertical-align: -2px; margin-right: 4px;"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>Telemetry</button>
          ` : html``}
          <button class="action-btn danger" @click=${(e: Event) => { e.stopPropagation(); this._dispatch('node-delete'); }}>Delete</button>
        </div>
      </div>
    `;
  }

  private _dispatch(eventName: string) {
    this.dispatchEvent(
      new CustomEvent(eventName, {
        detail: { node: this.node },
        bubbles: true,
        composed: true,
      })
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'meshcore-node-card': NodeCard;
  }
}
