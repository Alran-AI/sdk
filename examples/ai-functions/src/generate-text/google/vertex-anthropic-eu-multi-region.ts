import { createGoogleVertexAnthropic } from '@alran/google-vertex/anthropic';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

const vertexAnthropic = createGoogleVertexAnthropic({
  location: 'eu',
});

run(async () => {
  const result = await generateText({
    model: vertexAnthropic('claude-opus-5-5'),
    prompt: 'Say hello in one sentence.',
    maxRetries: 0,
  });

  console.log(result.text);
});
