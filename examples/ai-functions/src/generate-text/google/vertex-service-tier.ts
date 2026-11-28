import type {
  GoogleLanguageModelOptions,
  GoogleProviderMetadata,
} from '@alran/google';
import { googleVertex } from '@alran/google-vertex';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: googleVertex('gemini-3.1-pro-preview'),
    prompt: 'What color is the sky in one word?',
    providerOptions: {
      vertex: {
        sharedRequestType: 'priority',
      } satisfies GoogleLanguageModelOptions,
    },
  });

  const metadata = result.finalStep.providerMetadata?.googleVertex as
    | GoogleProviderMetadata
    | undefined;

  console.log(result.text);
  console.log('trafficType:', metadata?.usageMetadata?.trafficType);
});
