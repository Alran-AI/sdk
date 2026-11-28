import { generateText } from '@alran/sdk';

declare const model: any;

const result: any = await generateText({
  model,
  prompt: 'Hello!',
});

console.log(result.usage.inputTokenDetails.cacheReadTokens);

export {};
