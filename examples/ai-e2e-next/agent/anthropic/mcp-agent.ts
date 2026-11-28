import {
  anthropic,
  type AnthropicLanguageModelOptions,
} from '@alran/anthropic';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const anthropicMcpAgent = new ToolLoopAgent({
  model: anthropic('claude-sonnet-5-5'),
  providerOptions: {
    anthropic: {
      mcpServers: [
        {
          type: 'url',
          name: 'echo',
          url: 'https://echo.mcp.inevitable.fyi/mcp',
        },
      ],
    } satisfies AnthropicLanguageModelOptions,
  },
});

export type AnthropicMcpMessage = InferAgentUIMessage<typeof anthropicMcpAgent>;
