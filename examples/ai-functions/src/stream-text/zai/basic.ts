import { zai } from '@alran/zai';
import { streamText } from '@alran/sdk';
import { printFullStream } from '../../lib/print-full-stream';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: zai('glm-5.3'),
    prompt: 'Invent a new holiday and describe its traditions.',
    reasoning: 'high',
  });

  await printFullStream({ result });
});
