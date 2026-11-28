import { openai } from '@alran/openai';
import { generateText, wrapLanguageModel } from '@alran/sdk';
import { yourLogMiddleware } from './your-log-middleware';
import { run } from '../lib/run';

run(async () => {
  const result = await generateText({
    model: wrapLanguageModel({
      model: openai('gpt-6-astra'),
      middleware: yourLogMiddleware,
    }),
    prompt: 'What cities are in the United States?',
  });
});
