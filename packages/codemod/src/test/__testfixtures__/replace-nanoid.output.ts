// @ts-nocheck
import { generateText } from '@alran/sdk';
import { createCohere } from '@alran/cohere';
import { generateId } from '@alran/sdk';
import 'dotenv/config';

async function main() {
  const cohereProvider = createCohere({
    generateId,
  });

  const { text } = await generateText({
    model: cohereProvider('command-r-plus'),
    prompt: 'Write a short story about red pandas.',
  });
  console.log(text);
}

main().catch(console.error);
