# @alran/quiverai

## 2.0.88

### Patch Changes

- 02d3239: Prepare the independent Alran/Ottili AI SDK source fork and its initial package releases.
- Updated dependencies [02d3239]
  - @alran/open-responses@2.0.92
  - @alran/provider@4.0.40
  - @alran/provider-utils@5.0.86

## 2.0.87

### Patch Changes

- Updated dependencies [80d778a]
  - @alran/provider-utils@5.0.85
  - @alran/open-responses@2.0.91

## 2.0.86

### Patch Changes

- Updated dependencies [aa7cb79]
  - @alran/provider-utils@5.0.84
  - @alran/open-responses@2.0.90

## 2.0.85

### Patch Changes

- Updated dependencies [1d2c2ff]
  - @alran/provider-utils@5.0.83
  - @alran/open-responses@2.0.89

## 2.0.84

### Patch Changes

- Updated dependencies [10ff0b1]
- Updated dependencies [e878ab3]
- Updated dependencies [d99098a]
  - @alran/provider@4.0.39
  - @alran/provider-utils@5.0.82
  - @alran/open-responses@2.0.88

## 2.0.83

### Patch Changes

- Updated dependencies [6d50947]
  - @alran/provider-utils@5.0.81
  - @alran/open-responses@2.0.87

## 2.0.82

### Patch Changes

- 8ee1a11: Centralize QuiverAI language and image model IDs, editing and animation restrictions, capabilities, and provider option metadata in a model catalog.
- Updated dependencies [2ebc78b]
- Updated dependencies [cb4fa52]
  - @alran/provider-utils@5.0.80
  - @alran/provider@4.0.38
  - @alran/open-responses@2.0.86

## 2.0.81

### Patch Changes

- Updated dependencies [4311fa1]
- Updated dependencies [4311fa1]
  - @alran/provider-utils@5.0.79
  - @alran/open-responses@2.0.85

## 2.0.80

### Patch Changes

- Updated dependencies [88b9575]
  - @alran/provider-utils@5.0.78
  - @alran/open-responses@2.0.84

## 2.0.79

### Patch Changes

- Updated dependencies [9f37b45]
  - @alran/provider-utils@5.0.77
  - @alran/open-responses@2.0.83

## 2.0.78

### Patch Changes

- Updated dependencies [6400cf8]
- Updated dependencies [f608c05]
- Updated dependencies [cab9c1f]
- Updated dependencies [c70adf6]
  - @alran/provider-utils@5.0.76
  - @alran/provider@4.0.37
  - @alran/open-responses@2.0.82

## 2.0.77

### Patch Changes

- Updated dependencies [8452052]
  - @alran/open-responses@2.0.81

## 2.0.76

### Patch Changes

- Updated dependencies [36802d4]
- Updated dependencies [4b16915]
- Updated dependencies [e0143b0]
- Updated dependencies [934100c]
- Updated dependencies [892af4d]
- Updated dependencies [89aff56]
- Updated dependencies [41465fd]
- Updated dependencies [9754014]
- Updated dependencies [4bb73b0]
- Updated dependencies [2e44144]
  - @alran/provider@4.0.36
  - @alran/open-responses@2.0.80
  - @alran/provider-utils@5.0.75

## 2.0.75

### Patch Changes

- Updated dependencies [fa15312]
  - @alran/provider-utils@5.0.74
  - @alran/open-responses@2.0.79

## 2.0.74

### Patch Changes

- Updated dependencies [51ca5b7]
- Updated dependencies [dc6f1c3]
- Updated dependencies [4ae6986]
  - @alran/provider-utils@5.0.73
  - @alran/open-responses@2.0.78

## 2.0.73

### Patch Changes

- 7716e18: Support promises and synchronous or asynchronous callbacks in provider API key and token settings. Resolve credentials per authenticated request while preserving existing authentication behavior and synchronous credential serialization.

  The experimental OpenAI Live `getServerWebSocketConfig()` method can now resolve asynchronously. Await its result before using the connection settings.

- Updated dependencies [7716e18]
- Updated dependencies [5c247e9]
- Updated dependencies [dcd2f8d]
  - @alran/open-responses@2.0.77
  - @alran/provider-utils@5.0.72
  - @alran/provider@4.0.35

## 2.0.72

### Patch Changes

- 61a315e: fix: map the top-level `reasoning` option consistently across providers

  Providers now resolve reasoning the same way:

  1. A provider-specific reasoning setting in `providerOptions` is sent unchanged. OpenAI no longer drops `providerOptions.openai.reasoningEffort` values that are not in its list for the model, and Fireworks no longer rewrites `providerOptions.fireworks.reasoningEffort`. Fireworks also sends top-level `reasoning` values directly instead of rounding them to `'high'` at most, except for model families known to reject `'none'` (GPT-OSS, GLM-5.3, Muse Spark) or `'minimal'` (Nemotron, Inkling).
  2. Otherwise, `reasoning` maps to the closest level the model supports, rounding down, and rounds up only when there is no lower level. For example, `'xhigh'` now maps to `'high'` instead of `'max'` on Anthropic and Bedrock models without `xhigh` effort, and `'medium'` maps to `'low'` instead of `'high'` on DeepSeek, Kimi K3, and Mistral GLM-5.3 models.
  3. `'none'` on a model that cannot disable reasoning maps to the model's lowest level with a compatibility warning, instead of being dropped or sending a request the API rejects. This affects GPT-6 models without `'none'`, xAI grok-4.5 and later, Groq GPT-OSS, Kimi K3, Perplexity, QuiverAI, Bedrock OpenAI `gpt-oss` models, and Gemini 2.5 Pro (minimum thinking budget). Gemini 3 and Anthropic and Bedrock `between_tools` mappings now emit the compatibility warning too.

  `mapReasoningToProviderEffort` now accepts any `reasoning` value, returns an optional `providerOptionsEffort` unchanged, and rounds levels that are missing from the effort map to the closest supported level. `mapReasoningToProviderBudget` maps `'none'` to the minimum reasoning budget, always returns a budget, and uses the default percentage for levels missing from `budgetPercentages`. `OpenAICompatibleChatConfig` adds an optional `mapReasoning` function for mapping the top-level `reasoning` option.

- Updated dependencies [61a315e]
  - @alran/provider-utils@5.0.71
  - @alran/open-responses@2.0.76

## 2.0.71

### Patch Changes

- Updated dependencies [57086ff]
- Updated dependencies [95348b3]
  - @alran/provider-utils@5.0.70
  - @alran/open-responses@2.0.75

## 2.0.70

### Patch Changes

- Updated dependencies [e64ed82]
  - @alran/provider-utils@5.0.69
  - @alran/open-responses@2.0.74

## 2.0.69

### Patch Changes

- e729d58: chore(docs): update `README.md` for consistent format and to avoid duplication
- Updated dependencies [5475347]
- Updated dependencies [e729d58]
  - @alran/provider@4.0.34
  - @alran/open-responses@2.0.73
  - @alran/provider-utils@5.0.68

## 2.0.68

### Patch Changes

- Updated dependencies [8202f5b]
- Updated dependencies [85d84a1]
  - @alran/provider-utils@5.0.67
  - @alran/provider@4.0.33
  - @alran/open-responses@2.0.72

## 2.0.67

### Patch Changes

- Updated dependencies [43ad966]
- Updated dependencies [10026d1]
  - @alran/open-responses@2.0.71
  - @alran/provider@4.0.32
  - @alran/provider-utils@5.0.66

## 2.0.66

### Patch Changes

- 19cba9f: Defer construction of provider validation schemas until first use to reduce package import time.
- Updated dependencies [b089ce8]
- Updated dependencies [39a776b]
  - @alran/provider-utils@5.0.65
  - @alran/open-responses@2.0.70

## 2.0.65

### Patch Changes

- Updated dependencies [0c2a9de]
- Updated dependencies [200c47f]
  - @alran/provider@4.0.31
  - @alran/provider-utils@5.0.64
  - @alran/open-responses@2.0.69

## 2.0.64

### Patch Changes

- Updated dependencies [60cc252]
  - @alran/provider@4.0.30
  - @alran/open-responses@2.0.68
  - @alran/provider-utils@5.0.63

## 2.0.63

### Patch Changes

- Updated dependencies [0957554]
  - @alran/provider@4.0.29
  - @alran/provider-utils@5.0.62
  - @alran/open-responses@2.0.67

## 2.0.62

### Patch Changes

- Updated dependencies [130e871]
  - @alran/provider@4.0.28
  - @alran/open-responses@2.0.66
  - @alran/provider-utils@5.0.61

## 2.0.61

### Patch Changes

- Updated dependencies [2e89fa4]
  - @alran/provider-utils@5.0.60
  - @alran/open-responses@2.0.65

## 2.0.60

### Patch Changes

- Updated dependencies [9667bf2]
- Updated dependencies [e57803c]
- Updated dependencies [81663cc]
  - @alran/provider-utils@5.0.59
  - @alran/provider@4.0.27
  - @alran/open-responses@2.0.64

## 2.0.59

### Patch Changes

- Updated dependencies [4dbc902]
  - @alran/provider@4.0.26
  - @alran/open-responses@2.0.63
  - @alran/provider-utils@5.0.58

## 2.0.58

### Patch Changes

- Updated dependencies [9184a35]
  - @alran/provider@4.0.25
  - @alran/provider-utils@5.0.57
  - @alran/open-responses@2.0.62

## 2.0.57

### Patch Changes

- Updated dependencies [d3bcad9]
  - @alran/provider@4.0.24
  - @alran/open-responses@2.0.61
  - @alran/provider-utils@5.0.56

## 2.0.56

### Patch Changes

- Updated dependencies [fc1e19e]
- Updated dependencies [5094ebd]
- Updated dependencies [268225c]
- Updated dependencies [0af2f7c]
  - @alran/provider-utils@5.0.55
  - @alran/provider@4.0.23
  - @alran/open-responses@2.0.60

## 2.0.55

### Patch Changes

- Updated dependencies [2959d35]
- Updated dependencies [59116e6]
  - @alran/provider@4.0.22
  - @alran/provider-utils@5.0.54
  - @alran/open-responses@2.0.59

## 2.0.54

### Patch Changes

- Updated dependencies [8c65988]
- Updated dependencies [527a163]
  - @alran/provider@4.0.21
  - @alran/provider-utils@5.0.53
  - @alran/open-responses@2.0.58

## 2.0.53

### Patch Changes

- ede5b89: chore: migrate package builds from tsup to tsdown
- Updated dependencies [ede5b89]
  - @alran/open-responses@2.0.57
  - @alran/provider@4.0.20
  - @alran/provider-utils@5.0.52

## 2.0.52

### Patch Changes

- c2511c1: fix: use standards-compliant User-Agent header
- Updated dependencies [c2511c1]
  - @alran/open-responses@2.0.56
  - @alran/provider-utils@5.0.51

## 2.0.51

### Patch Changes

- 525efc5: feat(provider): advertise image model file and mask input support

  Use confirmed model IDs for capability declarations so unrecognized model names
  remain unknown. Include Together AI FLUX.2 Pro and Flex single-image editing, and
  allow asynchronous capability lookups and middleware overrides to resolve to
  unknown.

  Advertise QuiverAI Arrow 2 and Arrow 2 Telos file-input support, and mark Together
  AI Gemini image inputs unsupported by the current single-image request mapping.

- Updated dependencies [e3605f6]
- Updated dependencies [525efc5]
- Updated dependencies [8cf3f5b]
  - @alran/provider-utils@5.0.50
  - @alran/provider@4.0.19
  - @alran/open-responses@2.0.55

## 2.0.50

### Patch Changes

- Updated dependencies [af9597b]
- Updated dependencies [bc49f78]
  - @alran/provider-utils@5.0.49
  - @alran/open-responses@2.0.54

## 2.0.49

### Patch Changes

- Updated dependencies [be877ff]
  - @alran/provider-utils@5.0.48
  - @alran/open-responses@2.0.53

## 2.0.48

### Patch Changes

- 2147b86: Add QuiverAI Arrow 2 language models through the Responses API, with provider-local reasoning validation, stateless history replay, and workflow serialization that preserves QuiverAI configuration and behavior.

  Add reusable Open Responses transport configuration, response-error metadata extraction for generation and streaming, cache-write accounting, and OpenAI-compatible custom tools. Preserve text, image, and file custom-tool results and complete tool inputs when streaming deltas are omitted.

- Updated dependencies [2147b86]
  - @alran/open-responses@2.0.52

## 2.0.47

### Patch Changes

- Updated dependencies [fe07867]
- Updated dependencies [a4b0940]
- Updated dependencies [771e74b]
  - @alran/provider-utils@5.0.47

## 2.0.46

### Patch Changes

- Updated dependencies [ffb0e76]
  - @alran/provider@4.0.18
  - @alran/provider-utils@5.0.46

## 2.0.45

### Patch Changes

- 9528712: feat(quiverai): add SVG editing with source validation, reference images, and edit settings
- Updated dependencies [2973485]
- Updated dependencies [a4db5ea]
- Updated dependencies [2937ea2]
  - @alran/provider-utils@5.0.45

## 2.0.44

### Patch Changes

- 351b2ac: feat(quiverai): support Arrow 2 SVG animation through generateImage
- Updated dependencies [0455398]
  - @alran/provider-utils@5.0.44

## 2.0.43

### Patch Changes

- 89febde: Add Arrow 2 and Arrow 2 Telos model IDs, reasoning effort and SVG viewBox options, and fixed-credit billing metadata. Respect Arrow 2 output-token limits, stop applying legacy reference limits to newer models, and omit the unsupported vectorization output count with guidance for splitting multiple vectorizations into separate calls.
- Updated dependencies [215b25e]
- Updated dependencies [d4d96bf]
- Updated dependencies [a7dd893]
- Updated dependencies [3456e2c]
- Updated dependencies [c4e76de]
  - @alran/provider-utils@5.0.43
  - @alran/provider@4.0.17

## 2.0.42

### Patch Changes

- Updated dependencies [91c2128]
- Updated dependencies [2cd80b3]
- Updated dependencies [d06bb2a]
- Updated dependencies [123d71f]
- Updated dependencies [2fa5e0e]
  - @alran/provider-utils@5.0.42
  - @alran/provider@4.0.16

## 2.0.41

### Patch Changes

- Updated dependencies [5c0054d]
- Updated dependencies [39535af]
  - @alran/provider@4.0.15
  - @alran/provider-utils@5.0.41

## 2.0.40

### Patch Changes

- Updated dependencies [5ec21a6]
- Updated dependencies [7469a3b]
- Updated dependencies [813bb36]
- Updated dependencies [c43e4b7]
  - @alran/provider@4.0.14
  - @alran/provider-utils@5.0.40

## 2.0.39

### Patch Changes

- Updated dependencies [9942196]
  - @alran/provider@4.0.13
  - @alran/provider-utils@5.0.39

## 2.0.38

### Patch Changes

- Updated dependencies [912fb01]
  - @alran/provider@4.0.12
  - @alran/provider-utils@5.0.38

## 2.0.37

### Patch Changes

- Updated dependencies [a4ba394]
- Updated dependencies [45099da]
- Updated dependencies [9e1d1b2]
- Updated dependencies [a495511]
  - @alran/provider@4.0.11
  - @alran/provider-utils@5.0.37

## 2.0.36

### Patch Changes

- Updated dependencies [6bcc0f8]
  - @alran/provider-utils@5.0.36

## 2.0.35

### Patch Changes

- Updated dependencies [5190b67]
  - @alran/provider@4.0.10
  - @alran/provider-utils@5.0.35

## 2.0.34

### Patch Changes

- Updated dependencies [aa45741]
  - @alran/provider@4.0.9
  - @alran/provider-utils@5.0.34

## 2.0.33

### Patch Changes

- Updated dependencies [90192f1]
  - @alran/provider-utils@5.0.33

## 2.0.32

### Patch Changes

- Updated dependencies [3e125ba]
  - @alran/provider-utils@5.0.32

## 2.0.31

### Patch Changes

- Updated dependencies [a9782e1]
- Updated dependencies [35841f5]
- Updated dependencies [d2f3353]
  - @alran/provider-utils@5.0.31

## 2.0.30

### Patch Changes

- Updated dependencies [591d25b]
  - @alran/provider@4.0.8
  - @alran/provider-utils@5.0.30

## 2.0.29

### Patch Changes

- Updated dependencies [b74971f]
  - @alran/provider-utils@5.0.29

## 2.0.28

### Patch Changes

- Updated dependencies [e6087c9]
  - @alran/provider-utils@5.0.28

## 2.0.27

### Patch Changes

- Updated dependencies [7fbfc6d]
  - @alran/provider-utils@5.0.27

## 2.0.26

### Patch Changes

- Updated dependencies [401a4ba]
  - @alran/provider-utils@5.0.26

## 2.0.25

### Patch Changes

- Updated dependencies [ad6a650]
- Updated dependencies [81cd026]
  - @alran/provider@4.0.7
  - @alran/provider-utils@5.0.25

## 2.0.24

### Patch Changes

- Updated dependencies [1937bef]
  - @alran/provider-utils@5.0.24

## 2.0.23

### Patch Changes

- Updated dependencies [3469d0c]
  - @alran/provider@4.0.6
  - @alran/provider-utils@5.0.23

## 2.0.22

### Patch Changes

- Updated dependencies [2b60826]
  - @alran/provider-utils@5.0.22

## 2.0.21

### Patch Changes

- Updated dependencies [1bec07d]
  - @alran/provider-utils@5.0.21

## 2.0.20

### Patch Changes

- Updated dependencies [160ccdb]
  - @alran/provider-utils@5.0.20

## 2.0.19

### Patch Changes

- Updated dependencies [79e133c]
  - @alran/provider@4.0.5
  - @alran/provider-utils@5.0.19

## 2.0.18

### Patch Changes

- Updated dependencies [5fc7da5]
- Updated dependencies [93b2acd]
  - @alran/provider-utils@5.0.18

## 2.0.17

### Patch Changes

- Updated dependencies [fa95504]
  - @alran/provider-utils@5.0.17

## 2.0.16

### Patch Changes

- Updated dependencies [d8210b6]
- Updated dependencies [b192878]
  - @alran/provider-utils@5.0.16

## 2.0.15

### Patch Changes

- Updated dependencies [1659cd5]
- Updated dependencies [6a5bdff]
  - @alran/provider-utils@5.0.15

## 2.0.14

### Patch Changes

- Updated dependencies [0c464d9]
- Updated dependencies [c49380c]
  - @alran/provider-utils@5.0.14

## 2.0.13

### Patch Changes

- Updated dependencies [1e2f324]
  - @alran/provider@4.0.4
  - @alran/provider-utils@5.0.13

## 2.0.12

### Patch Changes

- Updated dependencies [02ffdcb]
- Updated dependencies [76cb673]
  - @alran/provider-utils@5.0.12

## 2.0.11

### Patch Changes

- Updated dependencies [cd06458]
  - @alran/provider-utils@5.0.11

## 2.0.10

### Patch Changes

- Updated dependencies [31c7be8]
  - @alran/provider-utils@5.0.10

## 2.0.9

### Patch Changes

- Updated dependencies [4be62c1]
- Updated dependencies [7805e4a]
- Updated dependencies [cd12954]
  - @alran/provider-utils@5.0.9

## 2.0.8

### Patch Changes

- Updated dependencies [e193290]
  - @alran/provider-utils@5.0.8

## 2.0.7

### Patch Changes

- Updated dependencies [0f93c57]
  - @alran/provider@4.0.3
  - @alran/provider-utils@5.0.7

## 2.0.6

### Patch Changes

- Updated dependencies [ac306ed]
  - @alran/provider-utils@5.0.6

## 2.0.5

### Patch Changes

- 5c5c0f5: Add experimental streaming transcription support for transcription models, including OpenAI `gpt-realtime-whisper` and xAI WebSocket STT.
- Updated dependencies [5c5c0f5]
  - @alran/provider@4.0.2
  - @alran/provider-utils@5.0.5

## 2.0.4

### Patch Changes

- Updated dependencies [c6f5e62]
  - @alran/provider-utils@5.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [8c616f0]
  - @alran/provider-utils@5.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [0274f34]
  - @alran/provider@4.0.1
  - @alran/provider-utils@5.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [6a436e3]
  - @alran/provider-utils@5.0.1

## 2.0.0

### Major Changes

- d56c97b: Add `@alran/quiverai` provider for QuiverAI SVG image generation and vectorization.

### Patch Changes

- b8396f0: trigger initial beta release

## 2.0.0-beta.7

### Patch Changes

- Updated dependencies [0416e3e]
  - @alran/provider@4.0.0-beta.20
  - @alran/provider-utils@5.0.0-beta.50

## 2.0.0-beta.6

### Patch Changes

- b8396f0: trigger initial beta release
- Updated dependencies [b8396f0]
  - @alran/provider-utils@5.0.0-beta.49
  - @alran/provider@4.0.0-beta.19

## 2.0.0-canary.5

### Patch Changes

- Updated dependencies [aeda373]
- Updated dependencies [375fdd7]
- Updated dependencies [b4507d5]
  - @alran/provider-utils@5.0.0-canary.48

## 2.0.0-canary.4

### Patch Changes

- Updated dependencies [bae5e2b]
  - @alran/provider-utils@5.0.0-canary.47

## 2.0.0-canary.3

### Patch Changes

- Updated dependencies [ce769dd]
  - @alran/provider@4.0.0-canary.18
  - @alran/provider-utils@5.0.0-canary.46

## 2.0.0-canary.2

### Patch Changes

- Updated dependencies [ee798eb]
- Updated dependencies [daf6637]
  - @alran/provider-utils@5.0.0-canary.45

## 2.0.0-canary.1

### Patch Changes

- Updated dependencies [6c93e36]
- Updated dependencies [f617ac2]
  - @alran/provider-utils@5.0.0-canary.44

## 2.0.0-canary.0

### Major Changes

- d56c97b: Add `@alran/quiverai` provider for QuiverAI SVG image generation and vectorization.
