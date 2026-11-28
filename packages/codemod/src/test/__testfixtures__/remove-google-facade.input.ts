// @ts-nocheck
import { createGoogleGenerativeAI } from '@alran/google';

const google = createGoogleGenerativeAI({
  apiKey: 'key',
  baseURL: 'url',
  headers: { 'custom': 'header' }
});
