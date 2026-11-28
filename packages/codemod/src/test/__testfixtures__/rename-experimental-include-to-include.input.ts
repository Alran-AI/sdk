import { generateText } from '@alran/sdk';

declare const model: any;

await generateText({
  model,
  prompt: 'Hello',
  experimental_include: {
    requestBody: true,
  },
});
