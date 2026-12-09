// The reason line shown under a message that was not sent.
//
// `parent-traffic-refusal.json` is the error object Home Assistant's websocket
// sent for a traffic refusal from meshcore-ha 3.0.6 under the Governed policy,
// recorded by calling the real send service through Home Assistant's test
// websocket client. The tests build their failures from it.

import { describe, expect, it, vi } from 'vitest';

import { sendChannelMessage, sendDirectMessage } from '../src/api';
import { ServiceCallError } from '../src/service-call-error';
import { describeSendFailure, sendFailureInfoFromError } from '../src/chat/send-failure';
import type { HomeAssistant } from '../src/types';
import refusal from './fixtures/parent-traffic-refusal.json';

function hassRejecting(error: unknown) {
  const callService = vi.fn().mockRejectedValue(error);
  return { hass: { callService } as unknown as HomeAssistant, callService };
}

async function failureOf(promise: Promise<void>): Promise<unknown> {
  try {
    await promise;
  } catch (err) {
    return err;
  }
  throw new Error('expected the send to fail');
}

describe('api send wrappers', () => {
  it('turn off the Home Assistant pop-up so the bubble is the only notice', async () => {
    const callService = vi.fn().mockResolvedValue(undefined);
    const hass = { callService } as unknown as HomeAssistant;
    await sendChannelMessage(hass, 1, 'hi', 'entry-1');
    await sendDirectMessage(hass, 'abcdef', 'hi', 'entry-1');
    for (const call of callService.mock.calls) {
      expect(call[3]).toBeUndefined(); // no target
      expect(call[4]).toBe(false); // notifyOnError
    }
  });

  it('keep the key and placeholders of a recorded refusal on a channel send', async () => {
    const { hass } = hassRejecting(refusal);
    const err = await failureOf(sendChannelMessage(hass, 1, 'hi'));
    expect(err).toBeInstanceOf(ServiceCallError);
    const e = err as ServiceCallError;
    expect(e.translationKey).toBe('traffic_deferred');
    expect(e.translationPlaceholders).toEqual({ lane: 'flood', seconds: '119' });
    expect(e.serviceMessage).toBe(refusal.message);
    expect(e.message).not.toContain('[object Object]');
  });

  it('keep the key and placeholders of a recorded refusal on a direct send', async () => {
    const { hass } = hassRejecting(refusal);
    const e = (await failureOf(sendDirectMessage(hass, 'abcdef', 'hi'))) as ServiceCallError;
    expect(e.translationKey).toBe('traffic_deferred');
  });

  it('turn numeric placeholders into strings', async () => {
    const { hass } = hassRejecting({ message: 'x', translation_key: 'k', translation_placeholders: { seconds: 12 } });
    const e = (await failureOf(sendChannelMessage(hass, 1, 'hi'))) as ServiceCallError;
    expect(e.translationPlaceholders).toEqual({ seconds: '12' });
  });

  it('accept a failure with no message, no key and no placeholders', async () => {
    for (const bad of [{}, undefined, null, 42]) {
      const { hass } = hassRejecting(bad);
      const e = (await failureOf(sendChannelMessage(hass, 1, 'hi'))) as ServiceCallError;
      expect(e).toBeInstanceOf(ServiceCallError);
      expect(e.serviceMessage).toBeUndefined();
      expect(e.translationKey).toBeUndefined();
    }
  });
});

describe('describeSendFailure', () => {
  it('says how long to wait for a recorded traffic refusal, without lane jargon', async () => {
    const { hass } = hassRejecting(refusal);
    const err = await failureOf(sendChannelMessage(hass, 1, 'hi'));
    const line = describeSendFailure(sendFailureInfoFromError(err));
    expect(line).toBe('Not sent: too much recent traffic. Try again in about 119 seconds.');
    expect(line).not.toContain('flood');
  });

  it('rounds the wait and uses the singular for one second', () => {
    const wait = (seconds: string) =>
      describeSendFailure({ translationKey: 'traffic_deferred', placeholders: { seconds } });
    expect(wait('1')).toBe('Not sent: too much recent traffic. Try again in about 1 second.');
    expect(wait('11.6')).toBe('Not sent: too much recent traffic. Try again in about 12 seconds.');
  });

  it('does not parse the English message when the placeholders are missing', () => {
    const line = describeSendFailure({
      translationKey: 'traffic_deferred',
      message: 'Mesh traffic flood lane is empty; try again in 7 seconds',
    });
    expect(line).toBe('Not sent: too much recent traffic. Try again shortly.');
    expect(line).not.toContain('7');
  });

  it('falls back to the parent message for any other reason', async () => {
    const tooLong = {
      code: 'service_validation_error',
      message: 'The channel message is 190 bytes. This companion can send 150 bytes. Make the message shorter.',
      translation_domain: 'meshcore',
      translation_key: 'channel_message_too_long',
      translation_placeholders: { size: '190', limit: '150' },
    };
    const { hass } = hassRejecting(tooLong);
    const err = await failureOf(sendChannelMessage(hass, 1, 'hi'));
    expect(describeSendFailure(sendFailureInfoFromError(err))).toBe(`Not sent: ${tooLong.message}`);
  });

  it('says no reason was given when there is no message', () => {
    expect(describeSendFailure({})).toBe('Not sent. No reason was given.');
    expect(describeSendFailure({ message: '   ' })).toBe('Not sent. No reason was given.');
    expect(describeSendFailure(sendFailureInfoFromError(undefined))).toBe('Not sent. No reason was given.');
  });

  it('shows the message of a plain Error thrown inside the panel', () => {
    expect(describeSendFailure(sendFailureInfoFromError(new Error('Invalid channel index')))).toBe(
      'Not sent: Invalid channel index',
    );
  });
});
