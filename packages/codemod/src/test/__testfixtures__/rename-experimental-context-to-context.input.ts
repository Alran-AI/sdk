import { tool } from '@alran/sdk';

export const weather = tool({
  inputSchema: {} as any,
  execute: async (input, { experimental_context }: any) => {
    return experimental_context;
  },
});
