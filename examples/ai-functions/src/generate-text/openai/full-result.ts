import { openai } from '@alran/openai';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: openai('gpt-6-luna'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  console.log(JSON.stringify(result, null, 2));
});
