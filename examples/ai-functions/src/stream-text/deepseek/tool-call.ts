import { deepSeek } from '@alran/deepseek';
import { isStepCount, streamText } from '@alran/sdk';
import { printFullStream } from '../../lib/print-full-stream';
import { run } from '../../lib/run';
import { weatherTool } from '../../tools/weather-tool';

run(async () => {
  const result = streamText({
    model: deepSeek('deepseek-v4-pro'),
    tools: { weather: weatherTool },
    stopWhen: isStepCount(2),
    prompt: 'What is the weather in San Francisco?',
  });

  printFullStream({ result });
});
