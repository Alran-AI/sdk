// @ts-nocheck
import { convertToModelMessages as toModel } from '@alran/sdk';

async function processMessages(uiMessages: any[]) {
  const modelMessages = await toModel(uiMessages);
  return modelMessages;
}

