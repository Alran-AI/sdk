import { weatherTool } from '@/tool/weather-tool';
import { openai } from '@alran/openai';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';

export const openaiQueueAgent = new ToolLoopAgent({
  model: openai('gpt-6.1-sol'),
  tools: { weather: weatherTool },
});

export type OpenAIQueueMessage = InferAgentUIMessage<typeof openaiQueueAgent>;
