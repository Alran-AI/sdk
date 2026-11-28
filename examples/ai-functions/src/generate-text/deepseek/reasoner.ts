import { deepSeek, DeepSeekLanguageModelChatOptions } from '@alran/deepseek';
import { generateText } from '@alran/sdk';
import { print } from '../../lib/print';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: deepSeek('deepseek-v4-pro'),
    prompt: 'How many "r"s are in the word "strawberry"?',
  });

  print('Content:', result.content);
  print('Usage:', result.usage);
  print('Finish reason:', result.finishReason);
});
