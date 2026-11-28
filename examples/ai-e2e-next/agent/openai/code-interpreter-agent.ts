import { openai } from '@alran/openai';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const openaiCodeInterpreterAgent = new ToolLoopAgent({
  model: openai('gpt-5.4-nano'),
  tools: {
    executeCode: openai.tools.codeInterpreter(),
  },
});

export type OpenAICodeInterpreterMessage = InferAgentUIMessage<
  typeof openaiCodeInterpreterAgent
>;
