import { describe, expect, it, vi } from 'vitest';
import { generateText, streamText } from '../../index';
import {
  createAlran,
  createOttili,
  DEFAULT_BASE_URL,
  DEFAULT_MODEL_ID,
} from './provider';

const apiKey = 'sdk-test-key';

function completion(content = 'Hello from Werk') {
  return {
    id: 'chatcmpl-test',
    object: 'chat.completion',
    created: 1_800_000_000,
    model: DEFAULT_MODEL_ID,
    choices: [
      {
        index: 0,
        message: { role: 'assistant', content },
        finish_reason: 'stop',
      },
    ],
    usage: { prompt_tokens: 9, completion_tokens: 4, total_tokens: 13 },
  };
}

describe('Ottili provider', () => {
  it('uses the Ottili endpoint and Werk model by default', async () => {
    const fetch = vi.fn(
      async (input: RequestInfo | URL, init?: RequestInit) => {
        expect(String(input)).toBe(DEFAULT_BASE_URL + '/chat/completions');
        const headers = new Headers(init?.headers);
        expect(headers.get('authorization')).toBe('Bearer ' + apiKey);
        return Response.json(completion());
      },
    );

    const provider = createOttili({ apiKey, fetch });
    const result = await generateText({
      model: provider(),
      prompt: 'Say hello.',
    });

    expect(DEFAULT_BASE_URL).toBe('https://ai.ottili.one/v1');
    expect(DEFAULT_MODEL_ID).toBe('ottili/werk-1.1');
    expect(result.text).toBe('Hello from Werk');
    expect(result.usage.totalTokens).toBe(13);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it('supports alternate models, query parameters, and custom headers', async () => {
    let requestBody: Record<string, unknown> | undefined;
    const fetch = vi.fn(
      async (input: RequestInfo | URL, init?: RequestInit) => {
        expect(String(input)).toBe(
          'https://gateway.example.test/custom/v1/chat/completions?tenant=research',
        );
        expect(new Headers(init?.headers).get('x-client')).toBe('alran-test');
        requestBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
        return Response.json(completion());
      },
    );

    const provider = createOttili({
      apiKey,
      baseURL: 'https://gateway.example.test/custom/v1/',
      queryParams: { tenant: 'research' },
      headers: { 'x-client': 'alran-test' },
      fetch,
    });

    await generateText({
      model: provider('ottili/auto'),
      prompt: 'Use the router.',
    });
    expect(requestBody?.model).toBe('ottili/auto');
  });

  it('maps reasoningEffort to reasoning_effort under the Ottili namespace', async () => {
    let requestBody: Record<string, unknown> | undefined;
    const provider = createOttili({
      apiKey,
      fetch: async (_input, init) => {
        requestBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
        return Response.json(completion());
      },
    });

    await generateText({
      model: provider(),
      prompt: 'Think carefully.',
      providerOptions: { ottili: { reasoningEffort: 'high' } },
    });

    expect(requestBody?.reasoning_effort).toBe('high');
  });

  it('uses the Alran provider-options namespace', async () => {
    let requestBody: Record<string, unknown> | undefined;
    const provider = createAlran({
      apiKey,
      fetch: async (_input, init) => {
        requestBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
        return Response.json(completion());
      },
    });

    await generateText({
      model: provider(),
      prompt: 'Use Alran.',
      providerOptions: { alran: { reasoningEffort: 'medium' } },
    });

    expect(provider.providerName).toBe('alran');
    expect(requestBody?.reasoning_effort).toBe('medium');
  });

  it('streams text and usage from server-sent events', async () => {
    const events = [
      {
        id: 'chatcmpl-stream',
        object: 'chat.completion.chunk',
        created: 1_800_000_000,
        model: DEFAULT_MODEL_ID,
        choices: [
          { index: 0, delta: { role: 'assistant' }, finish_reason: null },
        ],
      },
      {
        id: 'chatcmpl-stream',
        object: 'chat.completion.chunk',
        created: 1_800_000_000,
        model: DEFAULT_MODEL_ID,
        choices: [
          { index: 0, delta: { content: 'Streamed' }, finish_reason: null },
        ],
      },
      {
        id: 'chatcmpl-stream',
        object: 'chat.completion.chunk',
        created: 1_800_000_000,
        model: DEFAULT_MODEL_ID,
        choices: [{ index: 0, delta: {}, finish_reason: 'stop' }],
        usage: { prompt_tokens: 7, completion_tokens: 1, total_tokens: 8 },
      },
    ];
    const payload =
      events.map(event => 'data: ' + JSON.stringify(event) + '\n\n').join('') +
      'data: [DONE]\n\n';
    const provider = createOttili({
      apiKey,
      fetch: async () =>
        new Response(payload, {
          headers: { 'content-type': 'text/event-stream; charset=utf-8' },
        }),
    });

    const result = streamText({ model: provider(), prompt: 'Stream hello.' });
    expect(await result.text).toBe('Streamed');
    expect((await result.usage).totalTokens).toBe(8);
  });

  it('rejects empty keys and insecure remote URLs while allowing loopback HTTP', () => {
    expect(() => createOttili({ apiKey: '' })).toThrow(/apiKey is required/);
    expect(() =>
      createOttili({ apiKey, baseURL: 'http://example.test/v1' }),
    ).toThrow(/HTTPS/);
    expect(() =>
      createOttili({ apiKey, baseURL: 'https://user:pass@example.test/v1' }),
    ).toThrow(/credentials/);
    expect(() =>
      createOttili({ apiKey, baseURL: 'https://example.test/v1?token=x' }),
    ).toThrow(/query parameters/);
    expect(() =>
      createOttili({ apiKey, baseURL: 'http://127.0.0.1:18406/v1' }),
    ).not.toThrow();
  });
});
