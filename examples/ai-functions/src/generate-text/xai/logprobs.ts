import { xai, type XaiLanguageModelResponsesOptions } from '@alran/xai';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: xai.responses('grok-4.5'),
    prompt: 'write one short sentence about san francisco',
    providerOptions: {
      xai: {
        logprobs: true,
        topLogprobs: 3,
      } satisfies XaiLanguageModelResponsesOptions,
    },
  });

  console.log(result.text);
  console.log();
  console.log('warnings:', result.warnings);
  console.log('usage:', result.usage);
});
