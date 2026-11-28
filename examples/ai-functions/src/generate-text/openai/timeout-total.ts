import { openai } from '@alran/openai';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const { text, usage } = await generateText({
    model: openai('gpt-6-luna'),
    prompt: 'Invent a new holiday and describe its traditions.',
    timeout: { totalMs: 1000 }, // 1 second timeout using object format
  });

  console.log(text);
  console.log();
  console.log('Usage:', usage);
});
