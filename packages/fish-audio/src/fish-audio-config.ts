import type { Resolvable, FetchFunction } from '@alran/provider-utils';

export type FishAudioConfig = {
  provider: string;
  url: (options: { modelId: string; path: string }) => string;
  headers?: Resolvable<Record<string, string | undefined>>;
  fetch?: FetchFunction;
};
