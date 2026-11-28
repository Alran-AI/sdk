// @ts-nocheck
import { Provider, experimental_createProviderRegistry } from '@alran/sdk';

function createProvider(): Provider {
  return {
    languageModel: () => null,
    textEmbeddingModel: () => null
  };
}

function createRegistry(): Provider {
  return experimental_createProviderRegistry({
    test: createProvider()
  });
}

const registry: Provider = createRegistry();
