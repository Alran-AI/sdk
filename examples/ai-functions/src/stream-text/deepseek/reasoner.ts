import { deepSeek } from '@alran/deepseek';
import { streamText } from '@alran/sdk';
import { printFullStream } from '../../lib/print-full-stream';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: deepSeek('deepseek-v4-pro'),
    prompt: 'How many "r"s are in the word "strawberry"?',
  });

  printFullStream({ result });
});
