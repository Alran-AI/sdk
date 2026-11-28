import { weatherTool } from '@/tool/weather-tool';
import { openai } from '@alran/openai';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const weatherAgent = new ToolLoopAgent({
  model: openai('gpt-6-astra'),
  instructions: 'You are a helpful assistant.',
  tools: {
    weather: weatherTool,
  },
});

export type WeatherAgentUIMessage = InferAgentUIMessage<typeof weatherAgent>;
