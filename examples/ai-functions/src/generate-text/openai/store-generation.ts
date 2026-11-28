import {
  openai,
  type OpenAILanguageModelResponsesOptions,
} from '@alran/openai';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const { text, usage } = await generateText({
    model: openai('gpt-4o-mini'),
    prompt: 'Invent a new holiday and describe its traditions.',
    providerOptions: {
      openai: {
        store: true,
        metadata: {
          custom: 'value',
        },
      } satisfies OpenAILanguageModelResponsesOptions,
    },
  });

  console.log(text);
  console.log();
  console.log('Usage:', usage);
});
