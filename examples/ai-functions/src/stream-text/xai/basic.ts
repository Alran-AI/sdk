import { xai } from '@alran/xai';
import { streamText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: xai('grok-4.7'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  for await (const textPart of result.textStream) {
    process.stdout.write(textPart);
  }

  console.log();
  console.log('Token usage:', await result.usage);
  console.log('Finish reason:', await result.finishReason);
});
