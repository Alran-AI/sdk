import { anthropic } from '@alran/anthropic';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const anthropicWebFetch20260209Agent = new ToolLoopAgent({
  model: anthropic('claude-sonnet-5-5'),
  tools: {
    web_fetch: anthropic.tools.webFetch_20260209(),
  },
});

export type AnthropicWebFetch20260209Message = InferAgentUIMessage<
  typeof anthropicWebFetch20260209Agent
>;
