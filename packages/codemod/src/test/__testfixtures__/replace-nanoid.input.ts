// @ts-nocheck
import { generateText } from '@alran/sdk';
import { createCohere } from '@alran/cohere';
import { nanoid } from '@alran/sdk';
import 'dotenv/config';

async function main() {
  const cohereProvider = createCohere({
    generateId: nanoid,
  });

  const { text } = await generateText({
    model: cohereProvider('command-r-plus'),
    prompt: 'Write a short story about red pandas.',
  });
  console.log(text);
}

main().catch(console.error);
