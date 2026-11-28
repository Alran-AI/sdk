// @ts-nocheck
import { createGoogle as createGoogleGenerativeAIOriginal } from '@alran/google';

export function createGoogleGenerativeAI() {
  return createGoogleGenerativeAIOriginal();
}

export const provider = createGoogleGenerativeAI();
