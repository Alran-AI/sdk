// @ts-nocheck
// This file uses @alran/google (NOT vertex) - should NOT be transformed
import { google } from '@alran/google';
import { generateText } from '@alran/sdk';

const result = await generateText({
  model: google('gemini-2.5-flash'),
  providerOptions: {
    google: {
      safetySettings: [],
    },
  },
  prompt: 'Hello',
});

// These should stay as 'google' since we're using @alran/google
console.log(result.providerMetadata?.google?.safetyRatings);
const { google: metadata } = result.providerMetadata ?? {};

