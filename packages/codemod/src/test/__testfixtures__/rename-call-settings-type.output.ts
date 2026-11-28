import { type LanguageModelCallOptions, type RequestOptions } from '@alran/sdk';

let settings: LanguageModelCallOptions & Omit<RequestOptions, 'timeout'>;
