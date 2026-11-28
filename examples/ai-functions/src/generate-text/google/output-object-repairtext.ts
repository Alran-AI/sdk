import {
  extractJsonMiddleware,
  gateway,
  generateText,
  Output,
  wrapLanguageModel,
} from '@alran/sdk';
import { google } from '@alran/google';
import { z } from 'zod';
import { run } from '../../lib/run';

run(async () => {
  const { output } = await generateText({
    model: wrapLanguageModel({
      model: gateway('google/gemini-4-hydrogen'),
      middleware: extractJsonMiddleware(),
    }),
    tools: {
      google_search: google.tools.googleSearch({}),
    },
    output: Output.object({
      schema: z.object({
        recipe: z.object({
          name: z.string(),
          steps: z.array(z.string()),
        }),
      }),
    }),
    prompt: 'Generate a lasagna recipe.',
  });

  console.log(output);
});
