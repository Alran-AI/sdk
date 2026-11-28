import { moonshotai } from '@alran/moonshotai';
import { streamText } from '@alran/sdk';
import { printFullStream } from '../../lib/print-full-stream';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: moonshotai('kimi-k3'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  await printFullStream({ result });

  console.log('Token usage:', await result.usage);
  console.log('Finish reason:', await result.finishReason);
});
