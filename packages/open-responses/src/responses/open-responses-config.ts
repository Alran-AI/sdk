import type {
  Resolvable,
  FetchFunction,
  ResponseHandler,
} from '@alran/provider-utils';
import type { APICallError } from '@alran/provider';
import type { OpenResponsesExtensionRegistry } from '../open-responses-extension';
import type { ResponseError } from './open-responses-api';

export type OpenResponsesConfig = {
  provider: string;
  providerOptionsName: string;
  url: string;
  headers?: Resolvable<Record<string, string | undefined>>;
  fetch?: FetchFunction;
  failedResponseHandler?: ResponseHandler<APICallError>;
  getResponseErrorMetadata?: (error: ResponseError) => {
    statusCode?: number;
    isRetryable?: boolean;
  };
  generateId: () => string;
  extensionRegistry?: OpenResponsesExtensionRegistry;
  strictResponseInput?: boolean;
  customToolId?: `${string}.${string}`;
  structuredOutputs?: boolean;
};
