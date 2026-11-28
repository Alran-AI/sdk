import { voyage } from '@alran/voyage';
import { embed } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const { embedding, usage } = await embed({
    model: voyage.embedding('voyage-4'),
    value: 'sunny day at the beach',
  });

  console.log(embedding);
  console.log(usage);
});
