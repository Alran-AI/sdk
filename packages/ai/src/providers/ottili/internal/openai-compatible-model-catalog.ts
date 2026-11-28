/**
 * Ottili's Chat Completions gateway currently exposes JSON object output.
 * Structured JSON Schema support stays disabled until the platform contract
 * explicitly guarantees it.
 */
export const openaiCompatibleRequestDefaults = {
  language: { supportsStructuredOutputs: false },
} as const;
