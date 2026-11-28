import { google, type GoogleLanguageModelOptions } from '@alran/google';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: google('gemini-3.1-pro-preview'),
    prompt: 'What color is the sky in one word?',
    providerOptions: {
      google: {
        serviceTier: 'priority',
      } satisfies GoogleLanguageModelOptions,
    },
  });

  console.log(result.text);
  console.log(
    'serviceTier:',
    result.finalStep.providerMetadata?.google?.serviceTier,
  );
});
