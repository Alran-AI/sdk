import type { GoogleLanguageModelOptions } from '@alran/google';

export type GoogleVertexImageModelOptions = Omit<
  GoogleLanguageModelOptions,
  'responseModalities'
>;
