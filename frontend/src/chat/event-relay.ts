/**
 * Live event relay client.
 *
 * Home Assistant lets only administrators subscribe to `meshcore_*`
 * events with its own `subscribe_events` command. Chat's backend offers
 * `meshcore_chat/subscribe_events`, which forwards a fixed list of those
 * events to any signed-in user (see `ws_subscribe_events` in `ws_api.py`).
 *
 * `subscribeRelay` uses that command first. If it is missing or refused
 * (for example right after a HACS update, before Home Assistant has been
 * restarted), it falls back to Home Assistant's own event feed. That
 * fallback works for administrators only; for anyone else it fails too,
 * and the caller keeps relying on polling.
 */
import type { HassEvent, HomeAssistant } from '../types';

export const RELAY_COMMAND = 'meshcore_chat/subscribe_events';

export interface RelayEvent {
  event_type: string;
  data: Record<string, unknown>;
}

export interface RelayFilters {
  entry_id?: string;
  entity_id?: string;
}

export async function subscribeRelay(
  hass: HomeAssistant,
  events: string[],
  filters: RelayFilters,
  callback: (event: RelayEvent) => void,
): Promise<() => void> {
  const msg: Record<string, unknown> = { type: RELAY_COMMAND, events };
  if (filters.entry_id) msg.entry_id = filters.entry_id;
  if (filters.entity_id) msg.entity_id = filters.entity_id;

  try {
    return await hass.connection.subscribeMessage<RelayEvent>(callback, msg);
  } catch (relayError) {
    // Ask for every event at once; if any is refused, release the ones that
    // were granted and report the relay's own error.
    const results = await Promise.allSettled(
      events.map((eventType) =>
        // An async function body runs synchronously up to its first await,
        // so the calls are made now and a throw becomes a rejection.
        (async () => hass.connection.subscribeEvents((event: HassEvent) => {
          callback({ event_type: event.event_type ?? eventType, data: event.data });
        }, eventType))(),
      ),
    );
    const unsubs = results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []));
    if (unsubs.length !== results.length) {
      unsubs.forEach((fn) => fn());
      throw relayError;
    }
    return () => unsubs.forEach((fn) => fn());
  }
}
