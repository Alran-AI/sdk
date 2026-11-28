import { generateText } from '@alran/sdk';

declare const model: any;

const options = {
  model,
  system: 'hello',
  prompt: 'Hello',
  onStart: ({ system }: any) => {
    console.log(system);
  },
};

await generateText(options);
