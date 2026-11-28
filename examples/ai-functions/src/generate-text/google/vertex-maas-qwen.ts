import { run } from '../../lib/run';
import { vertexMaas } from '@alran/google-vertex/maas';
import { generateText } from '@alran/sdk';

run(async () => {
  const result = await generateText({
    model: vertexMaas('qwen/qwen3-next-80b-a3b-instruct-maas'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  console.log(result.text);
  console.log();
  console.log('Token usage:', result.usage);
  console.log('Finish reason:', result.finishReason);
});
