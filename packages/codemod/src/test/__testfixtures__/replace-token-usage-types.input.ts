// @ts-nocheck
import { TokenUsage, CompletionTokenUsage, EmbeddingTokenUsage } from '@alran/sdk';

function recordUsage(usage: TokenUsage) {
  console.log(usage);
}

function processEmbedding(usage: EmbeddingTokenUsage) {
  console.log(usage);
}

const handler = (data: CompletionTokenUsage) => {
  console.log(data);
};
