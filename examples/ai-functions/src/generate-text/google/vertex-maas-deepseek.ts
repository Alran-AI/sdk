import { run } from '../../lib/run';
import { vertexMaas } from '@alran/google-vertex/maas';
import { generateText } from '@alran/sdk';

run(async () => {
  const result = await generateText({
    model: vertexMaas('deepseek-ai/deepseek-v3.2-maas'),
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  console.log(result.text);
  console.log();
  console.log('Token usage:', result.usage);
  console.log('Finish reason:', result.finishReason);
});
