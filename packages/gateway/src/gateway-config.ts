import type {
  FetchFunction,
  Resolvable,
  WebSocketConstructor,
} from '@alran/provider-utils';

export type GatewayConfig = {
  baseURL: string;
  headers?: Resolvable<Record<string, string | undefined>>;
  fetch?: FetchFunction;
  webSocket?: WebSocketConstructor;
};
