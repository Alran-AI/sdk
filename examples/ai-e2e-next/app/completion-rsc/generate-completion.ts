'use server';

import { openai } from '@alran/openai';
import { streamText } from '@alran/sdk';
import { createStreamableValue } from '@alran/rsc';

export async function generateCompletion(prompt: string) {
  const result = streamText({
    model: openai('gpt-6-luna'),
    maxOutputTokens: 2000,
    prompt,
  });

  return createStreamableValue(result.textStream).value;
}
