import type {
  AlibabaLanguageModelOptions,
  AlibabaProviderOptions,
  AlibabaVideoModelOptions,
  AlibabaVideoProviderOptions,
} from '@alran/alibaba';
import type {
  AmazonBedrockLanguageModelOptions,
  AmazonBedrockRerankingModelOptions,
  BedrockProviderOptions,
  BedrockRerankingOptions,
} from '@alran/amazon-bedrock';
import type {
  AnthropicLanguageModelOptions,
  AnthropicProviderOptions,
} from '@alran/anthropic';
import type {
  OpenAIChatLanguageModelOptions as AzureOpenAIChatLanguageModelOptions,
  OpenAILanguageModelChatOptions as AzureOpenAILanguageModelChatOptions,
  OpenAILanguageModelResponsesOptions as AzureOpenAILanguageModelResponsesOptions,
  OpenAIResponsesProviderOptions as AzureOpenAIResponsesProviderOptions,
} from '@alran/azure';
import type {
  BlackForestLabsImageModelOptions,
  BlackForestLabsImageProviderOptions,
} from '@alran/black-forest-labs';
import type {
  ByteDanceVideoModelOptions,
  ByteDanceVideoProviderOptions,
} from '@alran/bytedance';
import type {
  CohereChatModelOptions,
  CohereLanguageModelOptions,
  CohereRerankingModelOptions,
  CohereRerankingOptions,
} from '@alran/cohere';
import type {
  DeepgramSpeechCallOptions,
  DeepgramSpeechModelOptions,
} from '@alran/deepgram';
import type {
  DeepSeekChatOptions,
  DeepSeekLanguageModelOptions,
} from '@alran/deepseek';
import type {
  FalImageModelOptions,
  FalImageProviderOptions,
  FalVideoModelOptions,
  FalVideoProviderOptions,
} from '@alran/fal';
import type {
  FireworksEmbeddingModelOptions,
  FireworksEmbeddingProviderOptions,
  FireworksLanguageModelOptions,
  FireworksProviderOptions,
} from '@alran/fireworks';
import type {
  GatewayLanguageModelOptions,
  GatewayProviderOptions,
} from '@alran/gateway';
import type {
  GoogleEmbeddingModelOptions,
  GoogleGenerativeAIEmbeddingProviderOptions,
  GoogleGenerativeAIImageProviderOptions,
  GoogleGenerativeAIProviderOptions,
  GoogleGenerativeAIVideoProviderOptions,
  GoogleImageModelOptions,
  GoogleLanguageModelOptions,
  GoogleVideoModelOptions,
  GoogleProvider,
  GoogleGenerativeAIProvider,
  GoogleProviderSettings,
  GoogleGenerativeAIProviderSettings,
  GoogleProviderMetadata,
  GoogleGenerativeAIProviderMetadata,
  GoogleVideoModelId,
  GoogleGenerativeAIVideoModelId,
} from '@alran/google';
import type {
  GoogleVertexImageModelOptions,
  GoogleVertexImageProviderOptions,
  GoogleVertexVideoModelOptions,
  GoogleVertexVideoProviderOptions,
} from '@alran/google-vertex';
import type {
  GroqLanguageModelOptions,
  GroqProviderOptions,
} from '@alran/groq';
import type {
  KlingAIVideoModelOptions,
  KlingAIVideoProviderOptions,
} from '@alran/klingai';
import type {
  LumaImageModelOptions,
  LumaImageProviderOptions,
} from '@alran/luma';
import type {
  MoonshotAILanguageModelOptions,
  MoonshotAIProviderOptions,
} from '@alran/moonshotai';
import type {
  OpenAIChatLanguageModelOptions,
  OpenAILanguageModelChatOptions,
  OpenAILanguageModelResponsesOptions,
  OpenAIResponsesProviderOptions,
} from '@alran/openai';
import type {
  OpenAICompatibleCompletionProviderOptions,
  OpenAICompatibleEmbeddingModelOptions,
  OpenAICompatibleEmbeddingProviderOptions,
  OpenAICompatibleLanguageModelChatOptions,
  OpenAICompatibleLanguageModelCompletionOptions,
  OpenAICompatibleProviderOptions,
} from '@alran/openai-compatible';
import type {
  ProdiaImageModelOptions,
  ProdiaImageProviderOptions,
} from '@alran/prodia';
import type {
  ReplicateImageModelOptions,
  ReplicateImageProviderOptions,
  ReplicateVideoModelOptions,
  ReplicateVideoProviderOptions,
} from '@alran/replicate';
import type {
  TogetherAIImageModelOptions,
  TogetherAIImageProviderOptions,
  TogetherAIRerankingModelOptions,
  TogetherAIRerankingOptions,
} from '@alran/togetherai';
import type {
  XaiImageModelOptions,
  XaiImageProviderOptions,
  XaiLanguageModelResponsesOptions,
  XaiResponsesProviderOptions,
} from '@alran/xai';
import { describe, expectTypeOf, it } from 'vitest';

describe('deprecated provider options type aliases', () => {
  describe('@alran/alibaba', () => {
    it('AlibabaProviderOptions equals AlibabaLanguageModelOptions', () => {
      expectTypeOf<AlibabaProviderOptions>().toEqualTypeOf<AlibabaLanguageModelOptions>();
    });
    it('AlibabaVideoProviderOptions equals AlibabaVideoModelOptions', () => {
      expectTypeOf<AlibabaVideoProviderOptions>().toEqualTypeOf<AlibabaVideoModelOptions>();
    });
  });

  describe('@alran/amazon-bedrock', () => {
    it('BedrockProviderOptions equals AmazonBedrockLanguageModelOptions', () => {
      expectTypeOf<BedrockProviderOptions>().toEqualTypeOf<AmazonBedrockLanguageModelOptions>();
    });
    it('BedrockRerankingOptions equals AmazonBedrockRerankingModelOptions', () => {
      expectTypeOf<BedrockRerankingOptions>().toEqualTypeOf<AmazonBedrockRerankingModelOptions>();
    });
  });

  describe('@alran/anthropic', () => {
    it('AnthropicProviderOptions equals AnthropicLanguageModelOptions', () => {
      expectTypeOf<AnthropicProviderOptions>().toEqualTypeOf<AnthropicLanguageModelOptions>();
    });
  });

  describe('@alran/azure', () => {
    it('OpenAIResponsesProviderOptions equals OpenAILanguageModelResponsesOptions', () => {
      expectTypeOf<AzureOpenAIResponsesProviderOptions>().toEqualTypeOf<AzureOpenAILanguageModelResponsesOptions>();
    });
    it('OpenAIChatLanguageModelOptions equals OpenAILanguageModelChatOptions', () => {
      expectTypeOf<AzureOpenAIChatLanguageModelOptions>().toEqualTypeOf<AzureOpenAILanguageModelChatOptions>();
    });
  });

  describe('@alran/black-forest-labs', () => {
    it('BlackForestLabsImageProviderOptions equals BlackForestLabsImageModelOptions', () => {
      expectTypeOf<BlackForestLabsImageProviderOptions>().toEqualTypeOf<BlackForestLabsImageModelOptions>();
    });
  });

  describe('@alran/bytedance', () => {
    it('ByteDanceVideoProviderOptions equals ByteDanceVideoModelOptions', () => {
      expectTypeOf<ByteDanceVideoProviderOptions>().toEqualTypeOf<ByteDanceVideoModelOptions>();
    });
  });

  describe('@alran/cohere', () => {
    it('CohereChatModelOptions equals CohereLanguageModelOptions', () => {
      expectTypeOf<CohereChatModelOptions>().toEqualTypeOf<CohereLanguageModelOptions>();
    });
    it('CohereRerankingOptions equals CohereRerankingModelOptions', () => {
      expectTypeOf<CohereRerankingOptions>().toEqualTypeOf<CohereRerankingModelOptions>();
    });
  });

  describe('@alran/deepgram', () => {
    it('DeepgramSpeechCallOptions equals DeepgramSpeechModelOptions', () => {
      expectTypeOf<DeepgramSpeechCallOptions>().toEqualTypeOf<DeepgramSpeechModelOptions>();
    });
  });

  describe('@alran/deepseek', () => {
    it('DeepSeekChatOptions equals DeepSeekLanguageModelOptions', () => {
      expectTypeOf<DeepSeekChatOptions>().toEqualTypeOf<DeepSeekLanguageModelOptions>();
    });
  });

  describe('@alran/fal', () => {
    it('FalImageProviderOptions equals FalImageModelOptions', () => {
      expectTypeOf<FalImageProviderOptions>().toEqualTypeOf<FalImageModelOptions>();
    });
    it('FalVideoProviderOptions equals FalVideoModelOptions', () => {
      expectTypeOf<FalVideoProviderOptions>().toEqualTypeOf<FalVideoModelOptions>();
    });
  });

  describe('@alran/fireworks', () => {
    it('FireworksProviderOptions equals FireworksLanguageModelOptions', () => {
      expectTypeOf<FireworksProviderOptions>().toEqualTypeOf<FireworksLanguageModelOptions>();
    });
    it('FireworksEmbeddingProviderOptions equals FireworksEmbeddingModelOptions', () => {
      expectTypeOf<FireworksEmbeddingProviderOptions>().toEqualTypeOf<FireworksEmbeddingModelOptions>();
    });
  });

  describe('@alran/gateway', () => {
    it('GatewayLanguageModelOptions equals GatewayProviderOptions', () => {
      expectTypeOf<GatewayLanguageModelOptions>().toEqualTypeOf<GatewayProviderOptions>();
    });
  });

  describe('@alran/google', () => {
    it('GoogleGenerativeAIProviderOptions equals GoogleLanguageModelOptions', () => {
      expectTypeOf<GoogleGenerativeAIProviderOptions>().toEqualTypeOf<GoogleLanguageModelOptions>();
    });
    it('GoogleGenerativeAIImageProviderOptions equals GoogleImageModelOptions', () => {
      expectTypeOf<GoogleGenerativeAIImageProviderOptions>().toEqualTypeOf<GoogleImageModelOptions>();
    });
    it('GoogleGenerativeAIEmbeddingProviderOptions equals GoogleEmbeddingModelOptions', () => {
      expectTypeOf<GoogleGenerativeAIEmbeddingProviderOptions>().toEqualTypeOf<GoogleEmbeddingModelOptions>();
    });
    it('GoogleGenerativeAIVideoProviderOptions equals GoogleVideoModelOptions', () => {
      expectTypeOf<GoogleGenerativeAIVideoProviderOptions>().toEqualTypeOf<GoogleVideoModelOptions>();
    });
    it('GoogleGenerativeAIProvider equals GoogleProvider', () => {
      expectTypeOf<GoogleGenerativeAIProvider>().toEqualTypeOf<GoogleProvider>();
    });
    it('GoogleGenerativeAIProviderSettings equals GoogleProviderSettings', () => {
      expectTypeOf<GoogleGenerativeAIProviderSettings>().toEqualTypeOf<GoogleProviderSettings>();
    });
    it('GoogleGenerativeAIProviderMetadata equals GoogleProviderMetadata', () => {
      expectTypeOf<GoogleGenerativeAIProviderMetadata>().toEqualTypeOf<GoogleProviderMetadata>();
    });
    it('GoogleGenerativeAIVideoModelId equals GoogleVideoModelId', () => {
      expectTypeOf<GoogleGenerativeAIVideoModelId>().toEqualTypeOf<GoogleVideoModelId>();
    });
  });

  describe('@alran/google-vertex', () => {
    it('GoogleVertexImageProviderOptions equals GoogleVertexImageModelOptions', () => {
      expectTypeOf<GoogleVertexImageProviderOptions>().toEqualTypeOf<GoogleVertexImageModelOptions>();
    });
    it('GoogleVertexVideoProviderOptions equals GoogleVertexVideoModelOptions', () => {
      expectTypeOf<GoogleVertexVideoProviderOptions>().toEqualTypeOf<GoogleVertexVideoModelOptions>();
    });
  });

  describe('@alran/groq', () => {
    it('GroqProviderOptions equals GroqLanguageModelOptions', () => {
      expectTypeOf<GroqProviderOptions>().toEqualTypeOf<GroqLanguageModelOptions>();
    });
  });

  describe('@alran/klingai', () => {
    it('KlingAIVideoProviderOptions equals KlingAIVideoModelOptions', () => {
      expectTypeOf<KlingAIVideoProviderOptions>().toEqualTypeOf<KlingAIVideoModelOptions>();
    });
  });

  describe('@alran/luma', () => {
    it('LumaImageProviderOptions equals LumaImageModelOptions', () => {
      expectTypeOf<LumaImageProviderOptions>().toEqualTypeOf<LumaImageModelOptions>();
    });
  });

  describe('@alran/moonshotai', () => {
    it('MoonshotAIProviderOptions equals MoonshotAILanguageModelOptions', () => {
      expectTypeOf<MoonshotAIProviderOptions>().toEqualTypeOf<MoonshotAILanguageModelOptions>();
    });
  });

  describe('@alran/openai', () => {
    it('OpenAIResponsesProviderOptions equals OpenAILanguageModelResponsesOptions', () => {
      expectTypeOf<OpenAIResponsesProviderOptions>().toEqualTypeOf<OpenAILanguageModelResponsesOptions>();
    });
    it('OpenAIChatLanguageModelOptions equals OpenAILanguageModelChatOptions', () => {
      expectTypeOf<OpenAIChatLanguageModelOptions>().toEqualTypeOf<OpenAILanguageModelChatOptions>();
    });
  });

  describe('@alran/openai-compatible', () => {
    it('OpenAICompatibleProviderOptions equals OpenAICompatibleLanguageModelChatOptions', () => {
      expectTypeOf<OpenAICompatibleProviderOptions>().toEqualTypeOf<OpenAICompatibleLanguageModelChatOptions>();
    });
    it('OpenAICompatibleCompletionProviderOptions equals OpenAICompatibleLanguageModelCompletionOptions', () => {
      expectTypeOf<OpenAICompatibleCompletionProviderOptions>().toEqualTypeOf<OpenAICompatibleLanguageModelCompletionOptions>();
    });
    it('OpenAICompatibleEmbeddingProviderOptions equals OpenAICompatibleEmbeddingModelOptions', () => {
      expectTypeOf<OpenAICompatibleEmbeddingProviderOptions>().toEqualTypeOf<OpenAICompatibleEmbeddingModelOptions>();
    });
  });

  describe('@alran/prodia', () => {
    it('ProdiaImageProviderOptions equals ProdiaImageModelOptions', () => {
      expectTypeOf<ProdiaImageProviderOptions>().toEqualTypeOf<ProdiaImageModelOptions>();
    });
  });

  describe('@alran/replicate', () => {
    it('ReplicateImageProviderOptions equals ReplicateImageModelOptions', () => {
      expectTypeOf<ReplicateImageProviderOptions>().toEqualTypeOf<ReplicateImageModelOptions>();
    });
    it('ReplicateVideoProviderOptions equals ReplicateVideoModelOptions', () => {
      expectTypeOf<ReplicateVideoProviderOptions>().toEqualTypeOf<ReplicateVideoModelOptions>();
    });
  });

  describe('@alran/togetherai', () => {
    it('TogetherAIRerankingOptions equals TogetherAIRerankingModelOptions', () => {
      expectTypeOf<TogetherAIRerankingOptions>().toEqualTypeOf<TogetherAIRerankingModelOptions>();
    });
    it('TogetherAIImageProviderOptions equals TogetherAIImageModelOptions', () => {
      expectTypeOf<TogetherAIImageProviderOptions>().toEqualTypeOf<TogetherAIImageModelOptions>();
    });
  });

  describe('@alran/xai', () => {
    it('XaiResponsesProviderOptions equals XaiLanguageModelResponsesOptions', () => {
      expectTypeOf<XaiResponsesProviderOptions>().toEqualTypeOf<XaiLanguageModelResponsesOptions>();
    });
    it('XaiImageProviderOptions equals XaiImageModelOptions', () => {
      expectTypeOf<XaiImageProviderOptions>().toEqualTypeOf<XaiImageModelOptions>();
    });
  });
});
