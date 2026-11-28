import { openai } from '@alran/openai';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  await generateText({
    model: openai('gpt-6-astra'),
    prompt: 'Invent a new holiday and describe its traditions.',
    onEnd(event) {
      console.dir(event, { depth: Infinity });
    },
  });
});
