import { anthropic } from '@alran/anthropic';
import { google } from '@alran/google';
import { openai } from '@alran/openai';
import { xai } from '@alran/xai';
import { uploadFile } from '@alran/sdk';

export async function POST(req: Request) {
  const {
    data,
    mediaType,
    filename,
    provider,
  }: {
    data: string;
    mediaType: string;
    filename: string;
    provider: 'anthropic' | 'google' | 'openai' | 'xai';
  } = await req.json();

  const filesMap = {
    anthropic: () => anthropic.files(),
    google: () => google.files(),
    openai: () => openai.files(),
    xai: () => xai.files(),
  };

  const result = await uploadFile({
    api: filesMap[provider](),
    data,
    mediaType,
    filename,
  });

  return Response.json({
    providerReference: result.providerReference,
    mediaType,
    filename,
  });
}
