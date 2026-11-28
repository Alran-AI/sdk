import type {
  GoogleLanguageModelOptions,
  GoogleProviderMetadata,
} from '@alran/google';
import { googleVertex } from '@alran/google-vertex';
import { streamText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: googleVertex('gemini-3.1-pro-preview'),
    prompt: 'What color is the sky in one word?',
    providerOptions: {
      vertex: {
        sharedRequestType: 'priority',
      } satisfies GoogleLanguageModelOptions,
    },
  });

  await result.consumeStream();

  const metadata = (await result.finalStep).providerMetadata?.googleVertex as
    | GoogleProviderMetadata
    | undefined;

  console.log(await result.text);
  console.log('trafficType:', metadata?.usageMetadata?.trafficType);
});
