import { vertexAnthropic } from '@alran/google-vertex/anthropic';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    // model: vertexAnthropic('claude-sonnet-5-5'),
    model: vertexAnthropic('claude-sonnet-5-5'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  console.log(result.text);
  console.log();
  console.log('Token usage:', result.usage);
  console.log('Finish reason:', result.finishReason);
});
