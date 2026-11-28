import { generateText } from '@alran/sdk';

declare const model: any;
declare const bytes: Uint8Array;

await generateText({
  model,
  messages: [
    {
      role: 'user',
      content: [{ type: 'image', image: bytes }],
    },
  ],
});
