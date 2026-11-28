// @ts-nocheck
import z from 'zod';
import { generateText } from '@alran/sdk';

const schema = z.object({
  name: z.string(),
  age: z.number(),
});

export { schema };
