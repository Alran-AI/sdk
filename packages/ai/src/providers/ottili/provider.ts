import type { LanguageModelV4 } from '@alran/provider';
import {
  resolveWith,
  type FetchFunction,
  type Resolvable,
  withUserAgentSuffix,
} from '@alran/provider-utils';
import { OpenAICompatibleChatLanguageModel } from './internal/chat/openai-compatible-chat-language-model';

export const DEFAULT_BASE_URL = 'https://ai.ottili.one/v1';
export const DEFAULT_MODEL_ID = 'ottili/werk-1.1';

export interface OttiliProviderOptions {
  /** API key created in the Alran AI Platform console. Required. */
  apiKey: string;
  /** OpenAI Chat Completions-compatible endpoint. Defaults to the Ottili API. */
  baseURL?: string;
  /** Model id used when the provider is called without an id. */
  defaultModel?: string;
  /** Additional headers. These override the generated Authorization header. */
  headers?: Record<string, string>;
  /** Query parameters appended to each API request. */
  queryParams?: Record<string, string>;
  /** Custom fetch implementation for middleware, proxies, and tests. */
  fetch?: FetchFunction;
  /** Request token usage in the final streaming chunk. Defaults to true. */
  includeUsage?: boolean;
}

export interface OttiliProvider {
  (modelId?: string): LanguageModelV4;
  chatModel(modelId?: string): LanguageModelV4;
  languageModel(modelId?: string): LanguageModelV4;
  readonly specificationVersion: 'v4';
  readonly defaultModel: string;
  readonly baseURL: string;
  readonly providerName: 'ottili' | 'alran';
}

function normalizeBaseURL(input: string): string {
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw new TypeError('baseURL must be an absolute URL.');
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    throw new TypeError(
      'baseURL must use HTTPS (HTTP is allowed for loopback development only).',
    );
  }
  if (url.username || url.password || url.search || url.hash) {
    throw new TypeError(
      'baseURL must not contain credentials, query parameters, or a fragment.',
    );
  }

  const hostname = url.hostname.toLowerCase();
  const isLoopback =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '::1' ||
    hostname === '[::1]';

  if (url.protocol === 'http:' && !isLoopback) {
    throw new TypeError(
      'Remote baseURL must use HTTPS. Insecure HTTP is only allowed for localhost development.',
    );
  }

  return url.origin + url.pathname.replace(/\/+$/, '');
}

function createProvider(
  providerName: 'ottili' | 'alran',
  options: OttiliProviderOptions,
): OttiliProvider {
  if (
    typeof options.apiKey !== 'string' ||
    options.apiKey.trim().length === 0
  ) {
    throw new TypeError('apiKey is required and must be a non-empty string.');
  }

  const baseURL = normalizeBaseURL(options.baseURL ?? DEFAULT_BASE_URL);
  const defaultModel = options.defaultModel ?? DEFAULT_MODEL_ID;
  if (typeof defaultModel !== 'string' || defaultModel.trim().length === 0) {
    throw new TypeError('defaultModel must be a non-empty model id.');
  }

  const customHeaders = { ...options.headers };
  const getHeaders: Resolvable<Record<string, string | undefined>> =
    resolveWith(options.apiKey, apiKey =>
      withUserAgentSuffix(
        {
          Authorization: 'Bearer ' + apiKey,
          ...customHeaders,
        },
        'alran-sdk/0.1.0',
      ),
    );

  const getURL = (path: string): string => {
    const url = new URL(baseURL + path);
    if (options.queryParams) {
      url.search = new URLSearchParams(options.queryParams).toString();
    }
    return url.toString();
  };

  const chatModel = (modelId = defaultModel): LanguageModelV4 =>
    new OpenAICompatibleChatLanguageModel(modelId, {
      provider: providerName + '.chat',
      url: ({ path }) => getURL(path),
      headers: getHeaders,
      fetch: options.fetch,
      includeUsage: options.includeUsage ?? true,
      supportsStructuredOutputs: false,
      supportsMultiPartToolContent: false,
    });

  const provider = ((modelId = defaultModel) =>
    chatModel(modelId)) as OttiliProvider;
  Object.defineProperties(provider, {
    specificationVersion: { value: 'v4', enumerable: true },
    chatModel: { value: chatModel, enumerable: true },
    languageModel: { value: chatModel, enumerable: true },
    defaultModel: { value: defaultModel, enumerable: true },
    baseURL: { value: baseURL, enumerable: true },
    providerName: { value: providerName, enumerable: true },
  });

  return provider;
}

/** Create the first-party Ottili provider backed by the fork's native model runtime. */
export function createOttili(options: OttiliProviderOptions): OttiliProvider {
  return createProvider('ottili', options);
}

/** Create the Alran-branded provider with the providerOptions.alran namespace. */
export function createAlran(options: OttiliProviderOptions): OttiliProvider {
  return createProvider('alran', options);
}
