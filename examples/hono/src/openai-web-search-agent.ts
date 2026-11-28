import {
  openai,
  type OpenAILanguageModelResponsesOptions,
} from '@alran/openai';
import { ToolLoopAgent } from '@alran/sdk';

export const openaiWebSearchAgent = new ToolLoopAgent({
  model: openai('gpt-6-luna'),
  tools: {
    web_search: openai.tools.webSearch({
      searchContextSize: 'low',
      userLocation: {
        type: 'approximate',
        city: 'San Francisco',
        region: 'California',
        country: 'US',
      },
    }),
  },
  providerOptions: {
    openai: {
      reasoningEffort: 'medium',
      reasoningSummary: 'detailed',
    } satisfies OpenAILanguageModelResponsesOptions,
  },
});
