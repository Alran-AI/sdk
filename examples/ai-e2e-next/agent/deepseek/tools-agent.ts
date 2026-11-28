import { weatherTool } from '@/tool/weather-tool';
import { deepSeek } from '@alran/deepseek';
import { ToolLoopAgent, type InferAgentUIMessage } from '@alran/sdk';
export const deepseekToolsAgent = new ToolLoopAgent({
  model: deepSeek('deepseek-v4-pro'),
  tools: { weather: weatherTool },
});

export type DeepSeekToolsAgentMessage = InferAgentUIMessage<
  typeof deepseekToolsAgent
>;
