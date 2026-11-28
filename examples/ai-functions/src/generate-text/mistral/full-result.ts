import { mistral } from '@alran/mistral';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: mistral('mistral-small-latest'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  console.log(JSON.stringify(result, null, 2));
});
