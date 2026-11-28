import { deepSeek } from '@alran/deepseek';
import { generateText, isStepCount } from '@alran/sdk';
import { print } from '../../lib/print';
import { run } from '../../lib/run';
import { weatherTool } from '../../tools/weather-tool';

run(async () => {
  const result = await generateText({
    model: deepSeek('deepseek-v4-pro'),
    tools: { weather: weatherTool },
    stopWhen: isStepCount(2),
    prompt: 'What is the weather in San Francisco?',
  });

  print('Content:', result.content);
});
