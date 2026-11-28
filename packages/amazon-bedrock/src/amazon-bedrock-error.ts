import {
  lazySchema,
  zodSchema,
  createJsonErrorResponseHandler,
} from '@alran/provider-utils';
import { z } from 'zod/v4';

export const AmazonBedrockErrorSchema = lazySchema(() =>
  zodSchema(
    z.object({
      message: z.string(),
      type: z.string().nullish(),
    }),
  ),
);

export const amazonBedrockFailedResponseHandler =
  createJsonErrorResponseHandler({
    errorSchema: AmazonBedrockErrorSchema,
    errorToMessage: error =>
      error.type == null ? error.message : `${error.type}: ${error.message}`,
  });
