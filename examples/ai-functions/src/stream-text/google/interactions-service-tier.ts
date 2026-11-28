import {
  google,
  type GoogleLanguageModelInteractionsOptions,
} from '@alran/google';
import { streamText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: google.interactions('gemini-4-hydrogen'),
    prompt: 'What color is the sky in one word?',
    providerOptions: {
      google: {
        serviceTier: 'priority',
      } satisfies GoogleLanguageModelInteractionsOptions,
    },
  });

  for await (const textPart of result.textStream) {
    process.stdout.write(textPart);
  }

  console.log();
  console.log(
    'serviceTier:',
    (await result.finalStep).providerMetadata?.google?.serviceTier,
  );
});
