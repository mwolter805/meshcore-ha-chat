/**
 * Firmware update notice.
 *
 * meshcore-ha 3.0.5 and later report newer firmware through `update` entities.
 * The backend only supplies the entity id (found by unique id, so a renamed
 * entity still works). The panel reads that entity's live state, so the notice
 * appears and clears the moment the entity changes.
 *
 * Display only: nothing here calls an update service.
 */
import { css, html, nothing, type TemplateResult } from 'lit';
import type { HomeAssistant } from './types';

export interface FirmwareUpdateInfo {
  installed: string;
  latest: string;
  /** Present only for a plain https link. */
  url?: string;
}

/**
 * The update to show for one entity, or null when there is nothing to show.
 *
 * Only state `on` counts: `off` also covers a skipped version, and
 * `unavailable`, `unknown` or a missing state (an entity in the registry with
 * no state yet) show nothing. Versions come from `installed_version` and
 * `latest_version`, never from `reported_version`.
 */
export function firmwareUpdateInfo(
  hass: HomeAssistant | undefined,
  entityId: string | null | undefined,
): FirmwareUpdateInfo | null {
  if (!entityId) return null;
  const state = hass?.states?.[entityId];
  if (!state || state.state !== 'on') return null;
  const attrs = state.attributes ?? {};
  const latest = attrs.latest_version;
  if (typeof latest !== 'string' || latest === '') return null;
  const installed = attrs.installed_version;
  const url = attrs.release_url;
  return {
    installed: typeof installed === 'string' ? installed : '',
    latest,
    url: typeof url === 'string' && url.startsWith('https://') ? url : undefined,
  };
}

/** True when any of the entities currently reports an update. */
export function anyFirmwareUpdate(
  hass: HomeAssistant | undefined,
  entityIds: ReadonlyArray<string | null | undefined> | undefined,
): boolean {
  return (entityIds ?? []).some((id) => firmwareUpdateInfo(hass, id) !== null);
}

/** The banner for one device card; `nothing` when no update is offered. */
export function renderFirmwareNotice(
  hass: HomeAssistant | undefined,
  entityId: string | null | undefined,
  role: 'companion radio' | 'repeater',
): TemplateResult | typeof nothing {
  const info = firmwareUpdateInfo(hass, entityId);
  if (!info) return nothing;
  return html`
    <div class="fw-notice" role="status">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M5 20h14v-2H5v2zm0-10h4v6h6v-6h4l-7-7-7 7z"/></svg>
      <div class="fw-text">
        <b>Firmware ${info.latest} available</b> for this ${role}
        <span class="fw-sub">${info.installed ? `Installed: ${info.installed} · ` : ''}Chat does not update firmware</span>
      </div>
      ${info.url
        ? html`<a href=${info.url} target="_blank" rel="noopener noreferrer">Release notes &#8599;</a>`
        : nothing}
    </div>
  `;
}

export const firmwareNoticeStyles = css`
  /* Item spacing uses margins, not flex gap (ignored before Safari 14.1 and
     Chrome 84): each item carries 10px on its left and top, and the
     padding is 10px smaller there, so the wrapped layout is unchanged. */
  .fw-notice {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    padding: 0 12px 10px 2px;
    margin: -4px 0 16px;
    border-radius: 8px;
    background: rgba(255, 152, 0, 0.1);
    border: 1px solid rgba(255, 152, 0, 0.35);
    font-size: 13px;
    color: var(--primary-text-color);
  }
  .fw-notice > * { margin: 10px 0 0 10px; }
  .fw-notice svg {
    flex-shrink: 0;
    color: #f57c00;
  }
  .fw-text {
    flex: 1 1 200px;
    min-width: 0;
  }
  .fw-text b {
    font-weight: 600;
  }
  .fw-sub {
    display: block;
    font-size: 12px;
    color: var(--secondary-text-color);
    margin-top: 1px;
  }
  .fw-notice a {
    color: var(--primary-color, #03a9f4);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
  }
`;
