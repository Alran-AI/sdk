import { fal } from '@alran/fal';
import { generateImage } from '@alran/sdk';
import { presentImages } from '../../lib/present-image';
import { run } from '../../lib/run';

run(async () => {
  const { images } = await generateImage({
    model: fal.image('fal-ai/recraft/v3/text-to-image'),
    prompt:
      'A Sumatran rhino meandering through a dense forest among fireflies at dusk',
  });
  await presentImages(images);
});
