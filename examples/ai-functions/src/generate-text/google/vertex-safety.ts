import type { GoogleLanguageModelOptions } from '@alran/google';
import { googleVertex } from '@alran/google-vertex';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: googleVertex('gemini-4-hydrogen'),
    providerOptions: {
      vertex: {
        safetySettings: [
          {
            category: 'HARM_CATEGORY_UNSPECIFIED',
            threshold: 'BLOCK_LOW_AND_ABOVE',
          },
        ],
      } satisfies GoogleLanguageModelOptions,
    },
    prompt: 'tell me a joke about a clown',
  });

  console.log(result.text);
  console.log();
  console.log('Token usage:', result.usage);
  console.log('Finish reason:', result.finishReason);
  console.log();
  console.log('Request body:', result.request?.body);
});
