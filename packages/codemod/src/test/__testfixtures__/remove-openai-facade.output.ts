// @ts-nocheck
import { createOpenAI } from '@alran/openai';

const openai = createOpenAI({
  apiKey: 'key',
  baseURL: 'url',
  headers: { 'custom': 'header' }
});
