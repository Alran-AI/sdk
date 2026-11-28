import { openai } from '@alran/openai';
import {
  generateText,
  wrapLanguageModel,
  type LanguageModelMiddleware,
} from '@alran/sdk';
import { run } from '../../lib/run';

const logProviderMetadataMiddleware: LanguageModelMiddleware = {
  transformParams: async ({ params }) => {
    console.log(
      'providerOptions: ' + JSON.stringify(params.providerOptions, null, 2),
    );
    return params;
  },
};

run(async () => {
  const { text } = await generateText({
    model: wrapLanguageModel({
      model: openai('gpt-6-astra'),
      middleware: logProviderMetadataMiddleware,
    }),
    providerOptions: {
      myMiddleware: {
        example: 'value',
      },
    },
    prompt: 'Invent a new holiday and describe its traditions.',
  });

  console.log(text);
});
