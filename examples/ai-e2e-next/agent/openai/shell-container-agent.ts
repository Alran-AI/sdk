import { openai } from '@alran/openai';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const openaiShellContainerAgent = new ToolLoopAgent({
  model: openai.responses('gpt-6-astra'),
  instructions:
    'You have access to a shell tool running in a hosted container. ' +
    'Commands are executed server-side by OpenAI.',
  tools: {
    shell: openai.tools.shell({
      environment: {
        type: 'containerAuto',
      },
    }),
  },
});

export type OpenAIShellContainerMessage = InferAgentUIMessage<
  typeof openaiShellContainerAgent
>;
