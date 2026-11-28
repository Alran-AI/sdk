import { openai } from '@alran/openai';
import { streamText, wrapLanguageModel } from '@alran/sdk';
import { yourLogMiddleware } from './your-log-middleware';
import { run } from '../lib/run';

run(async () => {
  const result = streamText({
    model: wrapLanguageModel({
      model: openai('gpt-6-astra'),
      middleware: yourLogMiddleware,
    }),
    prompt: 'What cities are in the United States?',
  });

  for await (const textPart of result.textStream) {
    // consume the stream
  }
});
