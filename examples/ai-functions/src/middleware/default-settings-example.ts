import { openai } from '@alran/openai';
import {
  defaultSettingsMiddleware,
  generateText,
  wrapLanguageModel,
} from '@alran/sdk';
import { run } from '../lib/run';

run(async () => {
  const result = await generateText({
    model: wrapLanguageModel({
      model: openai.responses('gpt-4.1'),
      middleware: defaultSettingsMiddleware({
        settings: {
          temperature: 0.5,
          providerOptions: {
            openai: {
              store: false,
            },
          },
        },
      }),
    }),
    prompt: 'What cities are in the United States?',
  });

  console.log(result.response.body);
});
