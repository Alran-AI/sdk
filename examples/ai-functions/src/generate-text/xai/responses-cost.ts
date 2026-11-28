import { xai } from '@alran/xai';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: xai.responses('grok-4-1-fast-non-reasoning'),
    prompt: 'What is the capital of France?',
  });

  console.log('Response:', result.text);
  console.log();
  console.log(
    'Provider metadata:',
    JSON.stringify(result.finalStep.providerMetadata, null, 2),
  );
});
