import { anthropic } from '@alran/anthropic';
import { generateText, Output } from '@alran/sdk';
import { type } from 'arktype';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: anthropic('claude-sonnet-5-5'),
    output: Output.object({
      schema: type({
        recipe: {
          name: 'string',
          ingredients: type({ name: 'string', amount: 'string' }).array(),
          steps: 'string[]',
        },
      }),
    }),
    prompt: 'Generate a lasagna recipe.',
  });

  console.dir(result.output.recipe, { depth: Infinity });
});
