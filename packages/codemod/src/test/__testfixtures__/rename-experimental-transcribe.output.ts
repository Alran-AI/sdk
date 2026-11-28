import {
  transcribe,
  type TranscriptionResult,
} from '@alran/sdk';

declare const transcriptionModel: any;
declare const audio: Uint8Array;

export const result: TranscriptionResult =
  await transcribe({
    model: transcriptionModel,
    audio,
  });
