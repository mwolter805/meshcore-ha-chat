// @vitest-environment node
import { describe, it, expect, afterEach } from 'vitest';
import { subscribeRelay, RELAY_COMMAND, type RelayEvent } from '../src/chat/event-relay';
import {
  describeSendFailedEvent,
  failureMatchesSend,
  type PendingSend,
} from '../src/chat/send-failure';
import { MessageStore, SPAM_RULES_UPDATED_EVENT } from '../src/chat/message-store';
import type { HomeAssistant, PanelConfig } from '../src/types';

function hassWith(connection: Record<string, unknown>): HomeAssistant {
  return { connection } as unknown as HomeAssistant;
}

describe('subscribeRelay', () => {
  it('uses the relay command with the events and filters', async () => {
    const sent: Array<Record<string, unknown>> = [];
    const hass = hassWith({
      subscribeMessage: async (_cb: unknown, msg: Record<string, unknown>) => {
        sent.push(msg);
        return () => {};
      },
      subscribeEvents: async () => {
        throw new Error('must not be used when the relay works');
      },
    });
    await subscribeRelay(hass, ['meshcore_message'], { entry_id: 'e1', entity_id: 'c1' }, () => {});
    expect(sent).toEqual([
      { type: RELAY_COMMAND, events: ['meshcore_message'], entry_id: 'e1', entity_id: 'c1' },
    ]);
  });

  it('leaves out filters that are not given', async () => {
    const sent: Array<Record<string, unknown>> = [];
    const hass = hassWith({
      subscribeMessage: async (_cb: unknown, msg: Record<string, unknown>) => {
        sent.push(msg);
        return () => {};
      },
    });
    await subscribeRelay(hass, ['meshcore_message'], {}, () => {});
    expect(sent[0]).toEqual({ type: RELAY_COMMAND, events: ['meshcore_message'] });
  });

  it('falls back to Home Assistant\'s own feed when the relay command is missing', async () => {
    const got: RelayEvent[] = [];
    const feeds: Record<string, (e: unknown) => void> = {};
    let unsubscribed = 0;
    const hass = hassWith({
      subscribeMessage: async () => {
        throw { code: 'unknown_command' };
      },
      subscribeEvents: async (cb: (e: unknown) => void, type: string) => {
        feeds[type] = cb;
        return () => { unsubscribed++; };
      },
    });
    const unsub = await subscribeRelay(
      hass,
      ['meshcore_message', 'meshcore_delivery_update'],
      { entity_id: 'c1' },
      (e) => got.push(e),
    );
    feeds.meshcore_message({ event_type: 'meshcore_message', data: { entity_id: 'c1', message: 'hi' } });
    feeds.meshcore_delivery_update({ event_type: 'meshcore_delivery_update', data: { entity_id: 'c1' } });
    expect(got.map((e) => e.event_type)).toEqual(['meshcore_message', 'meshcore_delivery_update']);
    expect(got[0].data.message).toBe('hi');
    unsub();
    expect(unsubscribed).toBe(2);
  });

  it('rethrows the relay error and cleans up when the fallback is refused too', async () => {
    let unsubscribed = 0;
    let calls = 0;
    const hass = hassWith({
      subscribeMessage: async () => {
        throw { code: 'unknown_command' };
      },
      subscribeEvents: async () => {
        calls++;
        if (calls === 2) throw { code: 'unauthorized' };
        return () => { unsubscribed++; };
      },
    });
    await expect(
      subscribeRelay(hass, ['meshcore_message', 'meshcore_delivery_update'], {}, () => {}),
    ).rejects.toEqual({ code: 'unknown_command' });
    expect(unsubscribed).toBe(1);
  });
});

describe('failure notice wording and matching', () => {
  it('words each reason', () => {
    expect(describeSendFailedEvent({ reason: 'contact_not_found' })).toBe(
      'Not sent: this contact is not in the contact list.',
    );
    expect(describeSendFailedEvent({ reason: 'not_connected' })).toBe('Not sent: the radio is not connected.');
    expect(describeSendFailedEvent({ reason: 'rejected' })).toBe('Not sent: the radio refused the message.');
    expect(describeSendFailedEvent({ reason: 'rejected', detail: 'busy' })).toBe(
      'Not sent: the radio refused the message (busy).',
    );
    expect(describeSendFailedEvent({ reason: 'send_failed', detail: 'secret error text' })).toBe(
      'May not have been sent. Check before sending again.',
    );
    expect(describeSendFailedEvent({ reason: 'something_new' })).toBe('Not sent.');
    expect(describeSendFailedEvent({})).toBe('Not sent.');
  });

  const direct: PendingSend = { kind: 'direct', target: 'AB12CD34EF56', entryId: 'e1' };
  const channel: PendingSend = { kind: 'channel', target: '2', entryId: 'e1' };

  it('matches a direct message by the exact quoted prefix, ignoring case', () => {
    const ev = { reason: 'not_connected', message_type: 'direct', target: "public key 'ab12cd34ef56'" };
    expect(failureMatchesSend(ev, direct)).toBe(true);
    expect(failureMatchesSend({ ...ev, target: "public key 'ab12cd'" }, direct)).toBe(false);
    expect(failureMatchesSend({ ...ev, target: "public key 'ab12cd34ef56ff'" }, direct)).toBe(false);
    expect(failureMatchesSend({ ...ev, target: "node_id 'Bob'" }, direct)).toBe(false);
    expect(failureMatchesSend({ ...ev, message_type: 'channel' }, direct)).toBe(false);
  });

  it('matches a channel message by index', () => {
    const ev = { reason: 'not_connected', message_type: 'channel', channel_idx: 2 };
    expect(failureMatchesSend(ev, channel)).toBe(true);
    expect(failureMatchesSend({ ...ev, channel_idx: 3 }, channel)).toBe(false);
    expect(failureMatchesSend({ reason: 'not_connected', message_type: 'channel' }, channel)).toBe(false);
  });

  it('compares the entry only when both sides name one', () => {
    const ev = { reason: 'not_connected', message_type: 'channel', channel_idx: 2 };
    expect(failureMatchesSend({ ...ev, entry_id: 'e2' }, channel)).toBe(false);
    expect(failureMatchesSend({ ...ev, entry_id: 'e1' }, channel)).toBe(true);
    expect(failureMatchesSend(ev, channel)).toBe(true);
    expect(failureMatchesSend({ ...ev, entry_id: 'e2' }, { ...channel, entryId: undefined })).toBe(true);
  });

  it('leaves raised refusals to the service error', () => {
    for (const reason of ['too_long', 'traffic_policy']) {
      expect(failureMatchesSend({ reason, message_type: 'channel', channel_idx: 2 }, channel)).toBe(false);
    }
  });
});

describe('message store live updates through the relay', () => {
  const config = { node_name: 'Radio', entry_id: 'radio-a' } as PanelConfig;
  const stores: MessageStore[] = [];
  afterEach(() => { stores.forEach((s) => s.destroy()); stores.length = 0; });

  function relayStore() {
    const s = new MessageStore(config) as any;
    stores.push(s);
    return s;
  }

  it('asks the relay for messages and delivery updates of one conversation, for the same entry', async () => {
    const s = relayStore();
    const sent: Array<Record<string, unknown>> = [];
    let callback: (e: RelayEvent) => void = () => {};
    s._hass = hassWith({
      subscribeMessage: async (cb: (e: RelayEvent) => void, msg: Record<string, unknown>) => {
        if ((msg.events as string[]).includes('meshcore_message')) callback = cb;
        sent.push(msg);
        return () => {};
      },
    });
    s._active = true;
    s._entityId = 'chan-1';
    await s._subscribeRealtime('chan-1');
    // Messages and delivery updates in one subscription; the spam-rule
    // event in its own, so an older backend that does not know it cannot
    // refuse the first.
    expect(sent).toHaveLength(2);
    expect(sent[0]).toMatchObject({
      type: RELAY_COMMAND,
      events: ['meshcore_message', 'meshcore_delivery_update'],
      entity_id: 'chan-1',
      entry_id: 'radio-a',
    });
    expect(sent[1]).toEqual({
      type: RELAY_COMMAND,
      events: [SPAM_RULES_UPDATED_EVENT],
      entry_id: 'radio-a',
    });
    callback({
      event_type: 'meshcore_message',
      data: { entity_id: 'chan-1', sender_name: 'Peer', message: 'live', timestamp: '2026-10-30T12:00:00Z', outgoing: false },
    });
    expect(s.messages.map((m: { text: string }) => m.text)).toContain('live');
    // A message for another conversation is ignored.
    callback({
      event_type: 'meshcore_message',
      data: { entity_id: 'other', sender_name: 'Peer', message: 'elsewhere', timestamp: '2026-10-30T12:00:01Z', outgoing: false },
    });
    expect(s.messages.map((m: { text: string }) => m.text)).not.toContain('elsewhere');
  });

  it('applies a delivery update from the relay', async () => {
    const s = relayStore();
    let callback: (e: RelayEvent) => void = () => {};
    s._hass = hassWith({
      subscribeMessage: async (cb: (e: RelayEvent) => void, msg: Record<string, unknown>) => {
        if ((msg.events as string[]).includes('meshcore_delivery_update')) callback = cb;
        return () => {};
      },
    });
    s._active = true;
    s._entityId = 'chan-1';
    s._messages = [{
      id: 'send-a', sendId: 'send-a', sender: 'Radio', text: 'out', timestamp: new Date(),
      isOutgoing: true, isSystem: false, raw: 'out', mentions: [],
    }];
    await s._subscribeRealtime('chan-1');
    callback({
      event_type: 'meshcore_delivery_update',
      data: { entity_id: 'chan-1', send_id: 'send-a', progressive: false, repeater_count: 3 },
    });
    expect(s.messages[0].deliveryStatus?.repeaterCount).toBe(3);
  });
});
