import { openai } from '@alran/openai';
import { generateImage } from '@alran/sdk';
import { presentImages } from '../../lib/present-image';
import { run } from '../../lib/run';

run(async () => {
  const { image } = await generateImage({
    model: openai.image('gpt-image-2'),
    prompt: 'The new york times home page for april 21 2026',
  });

  await presentImages([image]);
});
