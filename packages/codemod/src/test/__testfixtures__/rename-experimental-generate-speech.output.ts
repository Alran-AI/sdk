import {
  generateSpeech,
  type SpeechResult,
} from '@alran/sdk';

declare const speechModel: any;

export const result: SpeechResult =
  await generateSpeech({
    model: speechModel,
    text: 'Hello',
  });
