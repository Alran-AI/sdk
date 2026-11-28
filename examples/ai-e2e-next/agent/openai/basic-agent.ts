import {
  openai,
  type OpenAILanguageModelResponsesOptions,
} from '@alran/openai';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const openaiBasicAgent = new ToolLoopAgent({
  model: openai('gpt-6-luna'),
  reasoning: 'medium',
  providerOptions: {
    openai: {
      reasoningSummary: 'detailed',
      // store: false,
    } satisfies OpenAILanguageModelResponsesOptions,
  },
  onStepFinish: ({ request }) => {
    console.dir(request.body, { depth: Infinity });
  },
});

export type OpenAIBasicMessage = InferAgentUIMessage<typeof openaiBasicAgent>;
