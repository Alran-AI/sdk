import type { FetchFunction, Resolvable } from '@alran/provider-utils';

export type HeyGenConfig = {
  provider: string;
  baseURL: string;
  headers?: Resolvable<Record<string, string | undefined>>;
  fetch?: FetchFunction;
  _internal?: {
    currentDate?: () => Date;
  };
};
