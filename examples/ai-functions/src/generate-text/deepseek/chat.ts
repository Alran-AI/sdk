import { deepSeek } from '@alran/deepseek';
import { generateText } from '@alran/sdk';
import { print } from '../../lib/print';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: deepSeek('deepseek-v4-flash'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  print('Content:', result.content);
  print('Usage:', result.usage);
  print('Finish reason:', result.finishReason);
});
