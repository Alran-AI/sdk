import { anthropic } from '@alran/anthropic';
import { valibotSchema } from '@alran/valibot';
import { generateText, Output } from '@alran/sdk';
import * as v from 'valibot';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: anthropic('claude-sonnet-5-5'),
    output: Output.object({
      schema: valibotSchema(
        v.strictObject({
          recipe: v.strictObject({
            name: v.string(),
            ingredients: v.array(
              v.strictObject({
                name: v.string(),
                amount: v.string(),
              }),
            ),
            steps: v.array(v.string()),
          }),
        }),
      ),
    }),
    prompt: 'Generate a lasagna recipe.',
  });

  console.dir(result.output.recipe, { depth: Infinity });
});
