import { deepInfra, type DeepInfraImageModelOptions } from '@alran/deepinfra';
import { generateImage } from '@alran/sdk';
import { presentImages } from '../../lib/present-image';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateImage({
    model: deepInfra.image('black-forest-labs/FLUX-1-schnell'),
    prompt: 'A resplendent quetzal mid flight amidst raindrops',
    providerOptions: {
      deepinfra: {
        num_inference_steps: 4,
      } satisfies DeepInfraImageModelOptions,
    },
  });

  await presentImages(result.images);
});
