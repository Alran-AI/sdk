import { generateText } from '@alran/sdk';

declare const model: any;

const result: any = await generateText({
  model,
  messages: [{ role: 'user', content: 'Hello!' }],
});

console.log(result.usage.inputTokenDetails.cacheWriteTokens);

export {};
