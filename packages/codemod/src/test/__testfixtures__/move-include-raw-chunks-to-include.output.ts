import { streamText } from '@alran/sdk';

declare const model: any;

streamText({
  model,
  prompt: 'Hello',

  include: {
    rawChunks: true
  }
});
