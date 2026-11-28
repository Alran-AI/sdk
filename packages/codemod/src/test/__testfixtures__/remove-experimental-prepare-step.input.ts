import { generateText } from '@alran/sdk';

declare const model: any;
declare const weather: any;

const options = {
  model,
  tools: { weather },
  prompt: 'Hello',
  experimental_prepareStep: () => ({
    activeTools: ['weather'] as const,
  }),
};

await generateText(options);
