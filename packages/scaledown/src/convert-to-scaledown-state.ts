import {
  UnsupportedFunctionalityError,
  type Experimental_DecisionModelV4State as DecisionModelV4State,
} from '@alran/provider';
import { convertUint8ArrayToBase64 } from '@alran/provider-utils';

export function convertToScaleDownState(state: DecisionModelV4State) {
  const text: string[] = [];
  let document: string | undefined;
  let documentMimeType: string | undefined;

  for (const part of state) {
    if (part.type !== 'file') {
      text.push(part.type === 'text' ? part.text : JSON.stringify(part.value));
      continue;
    }
    if (
      document !== undefined ||
      part.data.type !== 'data' ||
      !['image/jpeg', 'image/png', 'image/tiff', 'application/pdf'].includes(
        part.mediaType,
      )
    ) {
      throw new UnsupportedFunctionalityError({
        functionality:
          'ScaleDown supports one JPEG, PNG, TIFF, or PDF document.',
      });
    }
    document =
      typeof part.data.data === 'string'
        ? part.data.data
        : convertUint8ArrayToBase64(part.data.data);
    documentMimeType = part.mediaType;
  }

  return {
    ...(text.length > 0 && { text: text.join('\n') }),
    ...(document !== undefined && {
      document,
      document_mime_type: documentMimeType,
    }),
  };
}
