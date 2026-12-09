import { describe, expect, it } from 'vitest';
import { anyFirmwareUpdate, firmwareUpdateInfo } from '../src/firmware-notice';
import type { HomeAssistant } from '../src/types';

function hassWith(
  entityId: string,
  state: string,
  attributes: Record<string, unknown> = {},
): HomeAssistant {
  return {
    states: {
      [entityId]: { entity_id: entityId, state, attributes },
    },
  } as unknown as HomeAssistant;
}

const ON_ATTRS = {
  installed_version: '1.16.0',
  latest_version: '1.19.0',
  release_url: 'https://github.com/meshcore-dev/MeshCore/releases/tag/companion-v1.19.0',
  reported_version: 'v1.16.0 (Build: 6 Jun 2026)',
};

describe('firmwareUpdateInfo', () => {
  it('returns versions and the link when the entity is on', () => {
    expect(firmwareUpdateInfo(hassWith('update.a', 'on', ON_ATTRS), 'update.a')).toEqual({
      installed: '1.16.0',
      latest: '1.19.0',
      url: ON_ATTRS.release_url,
    });
  });

  it('shows installed_version, never reported_version', () => {
    const info = firmwareUpdateInfo(hassWith('update.a', 'on', ON_ATTRS), 'update.a');
    expect(JSON.stringify(info)).not.toContain('Build');
  });

  it.each(['off', 'unavailable', 'unknown', ''])('shows nothing for state %j', (state) => {
    expect(firmwareUpdateInfo(hassWith('update.a', state, ON_ATTRS), 'update.a')).toBeNull();
  });

  it('shows nothing for a skipped version (state off)', () => {
    const hass = hassWith('update.a', 'off', { ...ON_ATTRS, skipped_version: '1.19.0' });
    expect(firmwareUpdateInfo(hass, 'update.a')).toBeNull();
  });

  it('shows nothing, and does not throw, when the entity has no state', () => {
    expect(firmwareUpdateInfo({ states: {} } as unknown as HomeAssistant, 'update.a')).toBeNull();
    expect(firmwareUpdateInfo(undefined, 'update.a')).toBeNull();
  });

  it('shows nothing without an entity id (older parent)', () => {
    expect(firmwareUpdateInfo(hassWith('update.a', 'on', ON_ATTRS), null)).toBeNull();
    expect(firmwareUpdateInfo(hassWith('update.a', 'on', ON_ATTRS), undefined)).toBeNull();
  });

  it('shows nothing when the latest version is missing', () => {
    expect(
      firmwareUpdateInfo(hassWith('update.a', 'on', { installed_version: '1.16.0' }), 'update.a'),
    ).toBeNull();
  });

  it.each([
    ['http://example.com/x'],
    ['javascript:alert(1)'],
    ['//example.com/x'],
    [''],
    [null],
    [42],
  ])('keeps the banner but drops an unsafe link %j', (url) => {
    const info = firmwareUpdateInfo(
      hassWith('update.a', 'on', { ...ON_ATTRS, release_url: url }),
      'update.a',
    );
    expect(info).not.toBeNull();
    expect(info?.url).toBeUndefined();
  });
});

describe('anyFirmwareUpdate', () => {
  const hass = {
    states: {
      'update.on': { entity_id: 'update.on', state: 'on', attributes: ON_ATTRS },
      'update.off': { entity_id: 'update.off', state: 'off', attributes: ON_ATTRS },
    },
  } as unknown as HomeAssistant;

  it('is true when any entity is on', () => {
    expect(anyFirmwareUpdate(hass, ['update.off', 'update.on'])).toBe(true);
  });

  it('is false for none, off, missing and empty input', () => {
    expect(anyFirmwareUpdate(hass, ['update.off', 'update.gone', null])).toBe(false);
    expect(anyFirmwareUpdate(hass, [])).toBe(false);
    expect(anyFirmwareUpdate(hass, undefined)).toBe(false);
  });
});
