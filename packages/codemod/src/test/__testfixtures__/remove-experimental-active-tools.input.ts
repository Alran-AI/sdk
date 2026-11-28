import { generateText } from '@alran/sdk';

declare const model: any;
declare const weather: any;

const options = {
  model,
  tools: { weather },
  prompt: 'Hello',
  experimental_activeTools: ['weather'] as const,
  prepareStep: async ({ stepNumber }: any): Promise<any> => {
    if (stepNumber === 0) {
      return {
        experimental_activeTools: ['weather'] as const,
      };
    }
  },
};

await generateText(options);
