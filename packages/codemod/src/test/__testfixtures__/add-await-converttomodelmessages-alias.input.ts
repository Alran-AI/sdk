// @ts-nocheck
import { convertToModelMessages as toModel } from '@alran/sdk';

async function processMessages(uiMessages: any[]) {
  const modelMessages = toModel(uiMessages);
  return modelMessages;
}

