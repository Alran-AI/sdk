import { weatherTool } from '@/tool/weather-tool';
import { anthropic } from '@alran/anthropic';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const anthropicToolsAgent = new ToolLoopAgent({
  model: anthropic('claude-haiku-5-5'),
  tools: {
    weather: weatherTool,
  },
});

export type AnthropicToolsAgentMessage = InferAgentUIMessage<
  typeof anthropicToolsAgent
>;
