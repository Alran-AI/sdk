import { openai } from '@alran/openai';
import { experimental_decide } from '@alran/sdk';
import { readFileSync } from 'node:fs';
import { run } from '../../lib/run';

run(async () => {
  const result = await experimental_decide({
    model: openai.decisionModel('gpt-6-luna'),
    state: [
      { type: 'text', text: 'Inspect the animal in this picture.' },
      {
        type: 'file',
        mediaType: 'image/png',
        data: readFileSync('data/comic-cat.png'),
      },
    ],
    questions: {
      cat: { type: 'boolean', instructions: 'Does the image show a cat?' },
      dog: { type: 'boolean', instructions: 'Does the image show a dog?' },
    },
  });
  console.log('Answers:', result.answers);
  console.log('Usage:', result.usage);
});
