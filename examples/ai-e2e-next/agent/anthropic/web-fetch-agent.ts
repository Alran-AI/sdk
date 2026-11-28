import { anthropic } from '@alran/anthropic';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const anthropicWebFetchAgent = new ToolLoopAgent({
  model: anthropic('claude-sonnet-5-5'),
  tools: {
    web_fetch: anthropic.tools.webFetch_20250910(),
  },
  reasoning: 'medium',
  telemetry: {
    functionId: 'anthropic-web-fetch-agent',
  },
});

export type AnthropicWebFetchMessage = InferAgentUIMessage<
  typeof anthropicWebFetchAgent
>;
