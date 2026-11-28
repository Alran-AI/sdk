import { cerebras } from '@alran/cerebras';
import { streamText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: cerebras('gpt-oss-120b'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  console.log(result);
  for await (const textPart of result.textStream) {
    process.stdout.write(textPart);
  }

  console.log();
  console.log('Token usage:', await result.usage);
  console.log('Finish reason:', await result.finishReason);
});
