import type { MoonshotAILanguageModelOptions } from '@alran/moonshotai';
import { gateway } from '@alran/gateway';
import { isStepCount, streamText } from '@alran/sdk';
import { printFullStream } from '../../lib/print-full-stream';
import { run } from '../../lib/run';
import { weatherTool } from '../../tools/weather-tool';

run(async () => {
  const result = streamText({
    model: gateway('moonshotai/kimi-k3'),
    providerOptions: {
      moonshotai: {
        reasoningEffort: 'max',
      } satisfies MoonshotAILanguageModelOptions,
    },
    tools: { weather: weatherTool },
    stopWhen: isStepCount(2),
    prompt: 'What is the weather in San Francisco?',
  });

  await printFullStream({ result });
});
