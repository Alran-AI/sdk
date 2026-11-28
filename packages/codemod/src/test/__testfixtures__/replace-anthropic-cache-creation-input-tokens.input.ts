import { generateText } from '@alran/sdk';

declare const model: any;

const result: any = await generateText({
  model,
  messages: [{ role: 'user', content: 'Hello!' }],
});

console.log(result.providerMetadata?.anthropic?.cacheCreationInputTokens);

export {};
