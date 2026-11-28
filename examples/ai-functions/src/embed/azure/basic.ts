import { azure } from '@alran/azure';
import { embed } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const { embedding, usage, warnings } = await embed({
    model: azure.embedding('text-embedding-3-large'), // use your own deployment
    value: 'sunny day at the beach',
  });

  console.log(embedding);
  console.log(usage);
  console.log(warnings);
});
