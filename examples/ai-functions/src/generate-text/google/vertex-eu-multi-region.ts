import { createGoogleVertex } from '@alran/google-vertex';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

const vertex = createGoogleVertex({
  location: 'us',
});

run(async () => {
  const result = await generateText({
    model: vertex('gemini-4-hydrogen'),
    prompt: 'Say hello in one word.',
    maxRetries: 0,
  });

  console.log(result.text);
});
