import { amazonBedrock } from '@alran/amazon-bedrock';
import { embed } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const { embedding, usage, warnings } = await embed({
    model: amazonBedrock.embedding('cohere.embed-english-v3'),
    value: 'sunny day at the beach',
  });

  console.log(embedding);
  console.log(usage);
  console.log(warnings);
});
