# @alran/azure

## 4.0.134

### Patch Changes

- 02d3239: Prepare the independent Alran/Ottili AI SDK source fork and its initial package releases.
- Updated dependencies [02d3239]
  - @alran/deepseek@3.0.92
  - @alran/openai@4.0.126
  - @alran/provider@4.0.40
  - @alran/provider-utils@5.0.86

## 4.0.133

### Patch Changes

- Updated dependencies [80d778a]
  - @alran/provider-utils@5.0.85
  - @alran/openai@4.0.125
  - @alran/deepseek@3.0.91

## 4.0.132

### Patch Changes

- Updated dependencies [aa7cb79]
- Updated dependencies [47c1403]
- Updated dependencies [2c7a5a0]
  - @alran/provider-utils@5.0.84
  - @alran/openai@4.0.124
  - @alran/deepseek@3.0.90

## 4.0.131

### Patch Changes

- Updated dependencies [c3ee424]
  - @alran/openai@4.0.123

## 4.0.130

### Patch Changes

- Updated dependencies [1d2c2ff]
- Updated dependencies [2af50d0]
  - @alran/provider-utils@5.0.83
  - @alran/openai@4.0.122
  - @alran/deepseek@3.0.89

## 4.0.129

### Patch Changes

- Updated dependencies [1a7440b]
  - @alran/openai@4.0.121

## 4.0.128

### Patch Changes

- Updated dependencies [ed981f8]
  - @alran/openai@4.0.120

## 4.0.127

### Patch Changes

- 3a48c5d: Add the MAI-Image-2.7 and MAI-Image-2.7-Flash image models and the `background` provider option (`'transparent'` or `'opaque'`) for MAI image generations and edits. On the MAI image API, `background: 'auto'` is not sent and produces a warning; OpenAI image deployments keep accepting it.
- Updated dependencies [5aa836f]
- Updated dependencies [10ff0b1]
- Updated dependencies [e878ab3]
- Updated dependencies [d99098a]
  - @alran/openai@4.0.119
  - @alran/provider@4.0.39
  - @alran/provider-utils@5.0.82
  - @alran/deepseek@3.0.88

## 4.0.126

### Patch Changes

- Updated dependencies [f5fc6ba]
  - @alran/deepseek@3.0.87
  - @alran/openai@4.0.118

## 4.0.125

### Patch Changes

- Updated dependencies [6d50947]
  - @alran/provider-utils@5.0.81
  - @alran/openai@4.0.117
  - @alran/deepseek@3.0.86

## 4.0.124

### Patch Changes

- 2ebc78b: Forward the provider's configured fetch transport when downloading file inputs. Add a `fetch` option to `createDownload` so core downloads can also use `guarded-fetch` for opt-in DNS validation on Node.js. The function returned by `createDownload` can now also be passed as `experimental_download` to `generateText` and `streamText`, and `experimental_download` now also handles generated file URLs returned by the model, so one hook covers all core downloads. Document that the default URL checks do not resolve DNS and recommend the guarded transport or network egress controls for untrusted URLs.

  Keep Azure image and Vertex tool-result downloads separate from provider authentication wrappers so file hosts never receive Azure bearer tokens or Vertex Express Mode API keys.

  Pass the call's abort signal to custom download requests, including prompt assets and generated files, so `experimental_download: createDownload({ fetch })` preserves cancellation and timeouts.

- Updated dependencies [2ebc78b]
- Updated dependencies [2ebc78b]
- Updated dependencies [6eff958]
- Updated dependencies [a279e86]
- Updated dependencies [cb4fa52]
  - @alran/openai@4.0.116
  - @alran/provider-utils@5.0.80
  - @alran/provider@4.0.38
  - @alran/deepseek@3.0.85

## 4.0.123

### Patch Changes

- Updated dependencies [5a645e9]
  - @alran/openai@4.0.115

## 4.0.122

### Patch Changes

- Updated dependencies [4311fa1]
- Updated dependencies [4311fa1]
  - @alran/provider-utils@5.0.79
  - @alran/deepseek@3.0.84
  - @alran/openai@4.0.114

## 4.0.121

### Patch Changes

- Updated dependencies [f9d43bd]
- Updated dependencies [22b8158]
- Updated dependencies [88b9575]
  - @alran/deepseek@3.0.83
  - @alran/openai@4.0.113
  - @alran/provider-utils@5.0.78

## 4.0.120

### Patch Changes

- Updated dependencies [9f37b45]
  - @alran/provider-utils@5.0.77
  - @alran/openai@4.0.112
  - @alran/deepseek@3.0.82

## 4.0.119

### Patch Changes

- 6400cf8: Add `resolveProviderOptions` to parse provider options that a model accepts under several `providerOptions` keys, either as aliases (`first`) or merged in order (`merge`), and use it for the existing multi-key lookups in the OpenAI, OpenAI-compatible, Anthropic, Google, and Amazon Bedrock models. Resolution behavior for these models is unchanged.
- Updated dependencies [6400cf8]
- Updated dependencies [f608c05]
- Updated dependencies [cab9c1f]
- Updated dependencies [c70adf6]
  - @alran/provider-utils@5.0.76
  - @alran/openai@4.0.111
  - @alran/provider@4.0.37
  - @alran/deepseek@3.0.81

## 4.0.118

### Patch Changes

- c6efa4b: Refactor Azure model ID logic into a model catalog that declares capabilities and provider options, and generate provider capability documentation from it. Export the OpenAI catalog internally for Azure to reuse. Request behavior is unchanged.
- Updated dependencies [c6efa4b]
- Updated dependencies [f6dbf04]
- Updated dependencies [646a7e3]
- Updated dependencies [6b97088]
  - @alran/openai@4.0.110

## 4.0.117

### Patch Changes

- 27528db: Expose `customTool` through `azure.tools` for Azure Responses models, sharing the OpenAI custom tool factory and its raw string input support.
- bf10079: Expose `azure.tools.applyPatch` for client-executed file edits through the Azure Responses API.
- 934100c: Report the actual OpenAI Chat HTTP endpoint (also used by Azure Chat and Bedrock Mantle Chat) through optional request metadata and model-call end events. Record its host and port on OpenTelemetry chat spans without exposing URL credentials, paths, queries, or fragments. Expose only the sanitized HTTP origin in text and object generation results and step/finish callbacks. Providers that do not report an endpoint leave these attributes unset.
- 5cc6d28: Expose `azure.tools.shell` for local and hosted shell execution through the Azure Responses API.
- 41465fd: Expose optional transcription word timings separately from segments and accept shared timestampGranularities. Explicit provider timing settings take precedence. OpenAI now sends timestamp_granularities only with verbose_json and warns when a requested timing is unavailable or excluded.
- Updated dependencies [27528db]
- Updated dependencies [7139593]
- Updated dependencies [7bb309d]
- Updated dependencies [7a90522]
- Updated dependencies [36802d4]
- Updated dependencies [6549344]
- Updated dependencies [5f9bb8e]
- Updated dependencies [e0143b0]
- Updated dependencies [934100c]
- Updated dependencies [892af4d]
- Updated dependencies [892af4d]
- Updated dependencies [89aff56]
- Updated dependencies [243bf22]
- Updated dependencies [5cc6d28]
- Updated dependencies [41465fd]
- Updated dependencies [9754014]
- Updated dependencies [4bb73b0]
- Updated dependencies [2e44144]
  - @alran/openai@4.0.109
  - @alran/deepseek@3.0.80
  - @alran/provider@4.0.36
  - @alran/provider-utils@5.0.75

## 4.0.116

### Patch Changes

- Updated dependencies [fa15312]
  - @alran/provider-utils@5.0.74
  - @alran/deepseek@3.0.79
  - @alran/openai@4.0.108

## 4.0.115

### Patch Changes

- Updated dependencies [4ae6986]
- Updated dependencies [4ae6986]
- Updated dependencies [51ca5b7]
- Updated dependencies [dc6f1c3]
- Updated dependencies [226b7da]
- Updated dependencies [4ae6986]
  - @alran/deepseek@3.0.78
  - @alran/openai@4.0.107
  - @alran/provider-utils@5.0.73

## 4.0.114

### Patch Changes

- 7716e18: Support promises and synchronous or asynchronous callbacks in provider API key and token settings. Resolve credentials per authenticated request while preserving existing authentication behavior and synchronous credential serialization.

  The experimental OpenAI Live `getServerWebSocketConfig()` method can now resolve asynchronously. Await its result before using the connection settings.

- Updated dependencies [7716e18]
- Updated dependencies [5c247e9]
- Updated dependencies [dcd2f8d]
  - @alran/deepseek@3.0.77
  - @alran/openai@4.0.106
  - @alran/provider-utils@5.0.72
  - @alran/provider@4.0.35

## 4.0.113

### Patch Changes

- Updated dependencies [47b1d8b]
- Updated dependencies [d07b475]
- Updated dependencies [61a315e]
  - @alran/openai@4.0.105
  - @alran/provider-utils@5.0.71
  - @alran/deepseek@3.0.76

## 4.0.112

### Patch Changes

- c3b6fef: fix(azure): treat all Azure Speech 502s as retryable again. MAI-Voice-2.1 now rejects unknown voices and unsupported styles with a 400, so the Envoy protocol-error 502 special case is removed.
- Updated dependencies [57086ff]
- Updated dependencies [01d7a03]
- Updated dependencies [599a97f]
- Updated dependencies [8375141]
- Updated dependencies [7eac057]
- Updated dependencies [436374e]
- Updated dependencies [9026c7d]
- Updated dependencies [95348b3]
  - @alran/provider-utils@5.0.70
  - @alran/openai@4.0.104
  - @alran/deepseek@3.0.75

## 4.0.111

### Patch Changes

- 02dbab1: add azure.tools.toolSearch and support azure provider options on responses function tools
- Updated dependencies [e64ed82]
- Updated dependencies [02dbab1]
- Updated dependencies [27a53b4]
  - @alran/provider-utils@5.0.69
  - @alran/openai@4.0.103
  - @alran/deepseek@3.0.74

## 4.0.110

### Patch Changes

- e729d58: chore(docs): update `README.md` for consistent format and to avoid duplication
- Updated dependencies [5475347]
- Updated dependencies [e729d58]
  - @alran/openai@4.0.102
  - @alran/provider@4.0.34
  - @alran/provider-utils@5.0.68
  - @alran/deepseek@3.0.73

## 4.0.109

### Patch Changes

- Updated dependencies [8202f5b]
- Updated dependencies [85d84a1]
  - @alran/provider-utils@5.0.67
  - @alran/provider@4.0.33
  - @alran/deepseek@3.0.72
  - @alran/openai@4.0.101

## 4.0.108

### Patch Changes

- Updated dependencies [43ad966]
- Updated dependencies [10026d1]
  - @alran/openai@4.0.100
  - @alran/deepseek@3.0.71
  - @alran/provider@4.0.32
  - @alran/provider-utils@5.0.66

## 4.0.107

### Patch Changes

- 7b4ad47: Defer construction of provider validation schemas until first use to reduce package import time.
- Updated dependencies [b089ce8]
- Updated dependencies [39a776b]
- Updated dependencies [df6fe35]
- Updated dependencies [c787919]
- Updated dependencies [0257b47]
  - @alran/provider-utils@5.0.65
  - @alran/openai@4.0.99
  - @alran/deepseek@3.0.70

## 4.0.106

### Patch Changes

- Updated dependencies [0c2a9de]
- Updated dependencies [200c47f]
- Updated dependencies [8b728ec]
- Updated dependencies [3cb1dae]
  - @alran/provider@4.0.31
  - @alran/provider-utils@5.0.64
  - @alran/openai@4.0.98
  - @alran/deepseek@3.0.69

## 4.0.105

### Patch Changes

- acbc819: Add an optional `modelId` setting to Azure OpenAI language-model factories for
  accurate telemetry and capability detection with custom deployment names. Keep
  the deployment ID for API routing and preserve existing behavior when the model
  ID is omitted.
- Updated dependencies [acbc819]
- Updated dependencies [60cc252]
  - @alran/openai@4.0.97
  - @alran/provider@4.0.30
  - @alran/deepseek@3.0.68
  - @alran/provider-utils@5.0.63

## 4.0.104

### Patch Changes

- 70a6398: Deprecate `azure.tools.webSearchPreview()` in favor of `azure.tools.webSearch()`.
- Updated dependencies [2be133e]
- Updated dependencies [0957554]
- Updated dependencies [fa98094]
  - @alran/openai@4.0.96
  - @alran/provider@4.0.29
  - @alran/provider-utils@5.0.62
  - @alran/deepseek@3.0.67

## 4.0.103

### Patch Changes

- Updated dependencies [130e871]
  - @alran/provider@4.0.28
  - @alran/openai@4.0.95
  - @alran/deepseek@3.0.66
  - @alran/provider-utils@5.0.61

## 4.0.102

### Patch Changes

- Updated dependencies [2e89fa4]
  - @alran/provider-utils@5.0.60
  - @alran/deepseek@3.0.65
  - @alran/openai@4.0.94

## 4.0.101

### Patch Changes

- Updated dependencies [216e2c9]
  - @alran/openai@4.0.93

## 4.0.100

### Patch Changes

- Updated dependencies [6aedb07]
- Updated dependencies [9667bf2]
- Updated dependencies [7b33cb0]
- Updated dependencies [e57803c]
- Updated dependencies [81663cc]
- Updated dependencies [e57803c]
- Updated dependencies [1f7e5ad]
  - @alran/openai@4.0.92
  - @alran/provider-utils@5.0.59
  - @alran/deepseek@3.0.64
  - @alran/provider@4.0.27

## 4.0.99

### Patch Changes

- Updated dependencies [5cf13d2]
- Updated dependencies [72e9d38]
- Updated dependencies [fb933f9]
- Updated dependencies [4dbc902]
  - @alran/openai@4.0.91
  - @alran/provider@4.0.26
  - @alran/deepseek@3.0.63
  - @alran/provider-utils@5.0.58

## 4.0.98

### Patch Changes

- Updated dependencies [6c59fb1]
  - @alran/openai@4.0.90

## 4.0.97

### Patch Changes

- Updated dependencies [9184a35]
  - @alran/provider@4.0.25
  - @alran/provider-utils@5.0.57
  - @alran/openai@4.0.89
  - @alran/deepseek@3.0.62

## 4.0.96

### Patch Changes

- Updated dependencies [32ff7ad]
  - @alran/openai@4.0.88

## 4.0.95

### Patch Changes

- Updated dependencies [bccc1b7]
  - @alran/openai@4.0.87

## 4.0.94

### Patch Changes

- Updated dependencies [d3bcad9]
  - @alran/provider@4.0.24
  - @alran/openai@4.0.86
  - @alran/deepseek@3.0.61
  - @alran/provider-utils@5.0.56

## 4.0.93

### Patch Changes

- 0af2f7c: chore: upgrade to TypeScript 6
- Updated dependencies [fc1e19e]
- Updated dependencies [5094ebd]
- Updated dependencies [99bdcd2]
- Updated dependencies [268225c]
- Updated dependencies [0af2f7c]
  - @alran/provider-utils@5.0.55
  - @alran/openai@4.0.85
  - @alran/provider@4.0.23
  - @alran/deepseek@3.0.60

## 4.0.92

### Patch Changes

- 35347c3: feat(azure): support MAI-Image models through the MAI image API

## 4.0.91

### Patch Changes

- 9210b70: fix(azure): report the Azure Speech voice-reset 502 as a non-retryable 400. An unknown voice or unsupported style on MAI-Voice-2.1 makes Azure Speech reset the connection with an Envoy `protocol error` 502; since this is a client input error, the resulting `APICallError` now carries `statusCode: 400` so HTTP clients and gateways do not retry it as a server error.
- Updated dependencies [2959d35]
- Updated dependencies [5b8e63b]
- Updated dependencies [59116e6]
  - @alran/provider@4.0.22
  - @alran/provider-utils@5.0.54
  - @alran/openai@4.0.84
  - @alran/deepseek@3.0.59

## 4.0.90

### Patch Changes

- 8952233: feat(azure): support MAI-Voice-2.1 and MAI-Voice-2.1-Flash speech generation, and MAI-Transcribe-2-Streaming streaming transcription through the MAI realtime API. Adds the `maiBaseURL` and `webSocket` settings and `providerOptions.azure.api: 'mai'`. Unknown MAI voices or styles now fail with a descriptive, non-retryable error.

## 4.0.89

### Patch Changes

- d08102b: Add test coverage for `resourceName` validation edge cases: labels at the 63-character limit, underscores, non-ASCII characters, and invalid `AZURE_RESOURCE_NAME` values for non-language models.

## 4.0.88

### Patch Changes

- 560ac0b: Route `mai-transcribe-1.5` to the Azure Speech API by default, like `mai-transcribe-2`. MAI-Transcribe-1.5 requests no longer send the `segment` timestamps default, which the model rejects.
- 00f2a59: Add MAI-Voice-2-Flash and MAI-Voice-2 speech generation through `azure.speech()` using Azure Speech text to speech (SSML), with voice, output format, speed, and `style`/`styleDegree` provider options. `language` picks a default voice when no voice is set. Select the API with `providerOptions.azure.api` to override model-based routing, and add `azure.speechModel()` as an alias of `azure.speech()`.

## 4.0.87

### Patch Changes

- 527a163: fix: validate hostname parts using `isValidHostnamePart`
- Updated dependencies [8c65988]
- Updated dependencies [527a163]
  - @alran/provider@4.0.21
  - @alran/provider-utils@5.0.53
  - @alran/openai@4.0.83
  - @alran/deepseek@3.0.58

## 4.0.86

### Patch Changes

- ede5b89: chore: migrate package builds from tsup to tsdown
- Updated dependencies [040033b]
- Updated dependencies [ea54a10]
- Updated dependencies [ede5b89]
  - @alran/openai@4.0.82
  - @alran/deepseek@3.0.57
  - @alran/provider@4.0.20
  - @alran/provider-utils@5.0.52

## 4.0.85

### Patch Changes

- Updated dependencies [4e94782]
  - @alran/openai@4.0.81

## 4.0.84

### Patch Changes

- 5b9f10b: Reject an Azure `resourceName` that is not a single DNS label, so a malformed value cannot rewrite the request host.
- c2511c1: fix: use standards-compliant User-Agent header
- Updated dependencies [c2511c1]
  - @alran/deepseek@3.0.56
  - @alran/openai@4.0.80
  - @alran/provider-utils@5.0.51

## 4.0.83

### Patch Changes

- 354af1c: Add MAI-Transcribe-2 file transcription through `azure.transcription()` using the Azure Speech API, with diarization, word/segment timestamps, transcript styles, locale forcing, and phrase lists. Select the API with `providerOptions.azure.api` to override model-based routing, add a `speechBaseURL` setting for the Speech endpoint, and add `azure.transcriptionModel()` as an alias of `azure.transcription()`.
- 525efc5: feat(provider): advertise image model file and mask input support

  Use confirmed model IDs for capability declarations so unrecognized model names
  remain unknown. Include Together AI FLUX.2 Pro and Flex single-image editing, and
  allow asynchronous capability lookups and middleware overrides to resolve to
  unknown.

  Advertise QuiverAI Arrow 2 and Arrow 2 Telos file-input support, and mark Together
  AI Gemini image inputs unsupported by the current single-image request mapping.

- Updated dependencies [e3605f6]
- Updated dependencies [525efc5]
  - @alran/provider-utils@5.0.50
  - @alran/openai@4.0.79
  - @alran/deepseek@3.0.55
  - @alran/provider@4.0.19

## 4.0.82

### Patch Changes

- Updated dependencies [94d5d6d]
  - @alran/openai@4.0.78

## 4.0.81

### Patch Changes

- Updated dependencies [af9597b]
- Updated dependencies [2abd503]
- Updated dependencies [bc49f78]
  - @alran/provider-utils@5.0.49
  - @alran/openai@4.0.77
  - @alran/deepseek@3.0.54

## 4.0.80

### Patch Changes

- Updated dependencies [be877ff]
  - @alran/provider-utils@5.0.48
  - @alran/deepseek@3.0.53
  - @alran/openai@4.0.76

## 4.0.79

### Patch Changes

- ca31b89: Export `OpenAIResponsesSystemMessageOptions` for typed message-level reasoning effort updates in Azure Responses models.
- Updated dependencies [ca31b89]
  - @alran/openai@4.0.75

## 4.0.78

### Patch Changes

- Updated dependencies [fe07867]
- Updated dependencies [a4b0940]
- Updated dependencies [4cf5a99]
- Updated dependencies [771e74b]
  - @alran/provider-utils@5.0.47
  - @alran/openai@4.0.74
  - @alran/deepseek@3.0.52

## 4.0.77

### Patch Changes

- Updated dependencies [6d1f881]
- Updated dependencies [ffb0e76]
- Updated dependencies [618dc11]
  - @alran/openai@4.0.73
  - @alran/provider@4.0.18
  - @alran/deepseek@3.0.51
  - @alran/provider-utils@5.0.46

## 4.0.76

### Patch Changes

- Updated dependencies [7bed0ef]
- Updated dependencies [411b3f2]
- Updated dependencies [e13c32f]
  - @alran/deepseek@3.0.50
  - @alran/openai@4.0.72

## 4.0.75

### Patch Changes

- Updated dependencies [2973485]
- Updated dependencies [e76a0a3]
- Updated dependencies [a4db5ea]
- Updated dependencies [2937ea2]
- Updated dependencies [a36eaaf]
  - @alran/provider-utils@5.0.45
  - @alran/openai@4.0.71
  - @alran/deepseek@3.0.49

## 4.0.74

### Patch Changes

- Updated dependencies [fd75cee]
- Updated dependencies [1f5bb62]
- Updated dependencies [0455398]
  - @alran/openai@4.0.70
  - @alran/provider-utils@5.0.44
  - @alran/deepseek@3.0.48

## 4.0.73

### Patch Changes

- Updated dependencies [215b25e]
- Updated dependencies [d4d96bf]
- Updated dependencies [a7dd893]
- Updated dependencies [3456e2c]
- Updated dependencies [c4e76de]
  - @alran/provider-utils@5.0.43
  - @alran/openai@4.0.69
  - @alran/provider@4.0.17
  - @alran/deepseek@3.0.47

## 4.0.72

### Patch Changes

- Updated dependencies [91c2128]
- Updated dependencies [2cd80b3]
- Updated dependencies [d06bb2a]
- Updated dependencies [123d71f]
- Updated dependencies [2fa5e0e]
  - @alran/provider-utils@5.0.42
  - @alran/provider@4.0.16
  - @alran/deepseek@3.0.46
  - @alran/openai@4.0.68

## 4.0.71

### Patch Changes

- Updated dependencies [5c0054d]
- Updated dependencies [39535af]
  - @alran/provider@4.0.15
  - @alran/openai@4.0.67
  - @alran/deepseek@3.0.45
  - @alran/provider-utils@5.0.41

## 4.0.70

### Patch Changes

- Updated dependencies [3867a4e]
  - @alran/deepseek@3.0.44

## 4.0.69

### Patch Changes

- Updated dependencies [5ec21a6]
- Updated dependencies [7469a3b]
- Updated dependencies [0de8886]
- Updated dependencies [d5e3024]
- Updated dependencies [0096850]
- Updated dependencies [813bb36]
- Updated dependencies [c43e4b7]
  - @alran/openai@4.0.66
  - @alran/provider@4.0.14
  - @alran/deepseek@3.0.43
  - @alran/provider-utils@5.0.40

## 4.0.68

### Patch Changes

- Updated dependencies [9942196]
- Updated dependencies [9942196]
  - @alran/provider@4.0.13
  - @alran/openai@4.0.65
  - @alran/deepseek@3.0.42
  - @alran/provider-utils@5.0.39

## 4.0.67

### Patch Changes

- Updated dependencies [912fb01]
- Updated dependencies [ccb8952]
  - @alran/provider@4.0.12
  - @alran/openai@4.0.64
  - @alran/deepseek@3.0.41
  - @alran/provider-utils@5.0.38

## 4.0.66

### Patch Changes

- 85db433: Include explicit message item types in Azure AI Foundry Responses requests.
- Updated dependencies [85db433]
- Updated dependencies [5fb2a64]
- Updated dependencies [e105b2b]
- Updated dependencies [45f2b6a]
  - @alran/openai@4.0.63

## 4.0.65

### Patch Changes

- Updated dependencies [8487955]
  - @alran/openai@4.0.62

## 4.0.64

### Patch Changes

- Updated dependencies [a4ba394]
- Updated dependencies [45099da]
- Updated dependencies [4a09793]
- Updated dependencies [9e1d1b2]
- Updated dependencies [a495511]
- Updated dependencies [685ed8c]
  - @alran/provider@4.0.11
  - @alran/openai@4.0.61
  - @alran/provider-utils@5.0.37
  - @alran/deepseek@3.0.40

## 4.0.63

### Patch Changes

- Updated dependencies [17e489e]
  - @alran/openai@4.0.60

## 4.0.62

### Patch Changes

- Updated dependencies [4af00d1]
- Updated dependencies [abb9ebf]
  - @alran/openai@4.0.59

## 4.0.61

### Patch Changes

- Updated dependencies [b54e551]
- Updated dependencies [17d3436]
  - @alran/openai@4.0.58

## 4.0.60

### Patch Changes

- Updated dependencies [048ce06]
- Updated dependencies [7243530]
  - @alran/openai@4.0.57

## 4.0.59

### Patch Changes

- Updated dependencies [6bcc0f8]
  - @alran/provider-utils@5.0.36
  - @alran/deepseek@3.0.39
  - @alran/openai@4.0.56

## 4.0.58

### Patch Changes

- Updated dependencies [5190b67]
- Updated dependencies [3fc40db]
  - @alran/provider@4.0.10
  - @alran/provider-utils@5.0.35
  - @alran/deepseek@3.0.38
  - @alran/openai@4.0.55

## 4.0.57

### Patch Changes

- Updated dependencies [f6fac50]
- Updated dependencies [e07b577]
  - @alran/openai@4.0.54

## 4.0.56

### Patch Changes

- Updated dependencies [7439d7a]
  - @alran/openai@4.0.53

## 4.0.55

### Patch Changes

- 993e900: Construct OpenAI v1 URLs for Azure AI Foundry (`*.services.ai.azure.com`) and Cognitive Services (`*.cognitiveservices.azure.com`) hostnames while preserving complete v1 and Foundry project base URLs.

## 4.0.54

### Patch Changes

- Updated dependencies [1c68540]
- Updated dependencies [aa45741]
  - @alran/openai@4.0.52
  - @alran/provider@4.0.9
  - @alran/deepseek@3.0.37
  - @alran/provider-utils@5.0.34

## 4.0.53

### Patch Changes

- Updated dependencies [90192f1]
  - @alran/provider-utils@5.0.33
  - @alran/deepseek@3.0.36
  - @alran/openai@4.0.51

## 4.0.52

### Patch Changes

- Updated dependencies [e6a2992]
- Updated dependencies [41f016e]
  - @alran/openai@4.0.50
  - @alran/deepseek@3.0.35

## 4.0.51

### Patch Changes

- Updated dependencies [2523403]
- Updated dependencies [3e125ba]
  - @alran/openai@4.0.49
  - @alran/provider-utils@5.0.32
  - @alran/deepseek@3.0.34

## 4.0.50

### Patch Changes

- d2f3353: Split OpenAI and Azure OpenAI embedding requests by a conservative UTF-8 byte budget derived from their aggregate token limit, in addition to input count limits.
- Updated dependencies [a9782e1]
- Updated dependencies [eee6200]
- Updated dependencies [35841f5]
- Updated dependencies [d2f3353]
  - @alran/openai@4.0.48
  - @alran/provider-utils@5.0.31
  - @alran/deepseek@3.0.33

## 4.0.49

### Patch Changes

- 0e36ab5: Warn and omit deprecated or ineffective DeepSeek sampling options while
  preserving penalty sampling for Azure-hosted DeepSeek models.
- Updated dependencies [0e36ab5]
- Updated dependencies [068be49]
- Updated dependencies [56d47f5]
- Updated dependencies [49ba214]
- Updated dependencies [1ca2519]
- Updated dependencies [591d25b]
- Updated dependencies [f2a2598]
- Updated dependencies [f8e24b6]
- Updated dependencies [320b700]
- Updated dependencies [f70bd8a]
- Updated dependencies [2214258]
- Updated dependencies [f1cadd0]
- Updated dependencies [01fa8de]
- Updated dependencies [348dacb]
- Updated dependencies [560fc39]
- Updated dependencies [2814b2d]
  - @alran/deepseek@3.0.32
  - @alran/openai@4.0.47
  - @alran/provider@4.0.8
  - @alran/provider-utils@5.0.30

## 4.0.48

### Patch Changes

- Updated dependencies [b74971f]
  - @alran/provider-utils@5.0.29
  - @alran/deepseek@3.0.31
  - @alran/openai@4.0.46

## 4.0.47

### Patch Changes

- Updated dependencies [9a4337d]
  - @alran/deepseek@3.0.30

## 4.0.46

### Patch Changes

- Updated dependencies [6be0f51]
  - @alran/openai@4.0.45

## 4.0.45

### Patch Changes

- Updated dependencies [e6087c9]
  - @alran/provider-utils@5.0.28
  - @alran/openai@4.0.44
  - @alran/deepseek@3.0.29

## 4.0.44

### Patch Changes

- Updated dependencies [a062795]
  - @alran/openai@4.0.43

## 4.0.43

### Patch Changes

- Updated dependencies [b6fff2e]
  - @alran/openai@4.0.42

## 4.0.42

### Patch Changes

- Updated dependencies [59d6def]
  - @alran/openai@4.0.41

## 4.0.41

### Patch Changes

- Updated dependencies [e19a4a6]
  - @alran/openai@4.0.40

## 4.0.40

### Patch Changes

- Updated dependencies [7fbfc6d]
  - @alran/provider-utils@5.0.27
  - @alran/deepseek@3.0.28
  - @alran/openai@4.0.39

## 4.0.39

### Patch Changes

- Updated dependencies [d302134]
  - @alran/openai@4.0.38

## 4.0.38

### Patch Changes

- Updated dependencies [401a4ba]
  - @alran/provider-utils@5.0.26
  - @alran/deepseek@3.0.27
  - @alran/openai@4.0.37

## 4.0.37

### Patch Changes

- Updated dependencies [6157098]
- Updated dependencies [4cd4548]
- Updated dependencies [ad6a650]
- Updated dependencies [81cd026]
  - @alran/openai@4.0.36
  - @alran/provider@4.0.7
  - @alran/provider-utils@5.0.25
  - @alran/deepseek@3.0.26

## 4.0.36

### Patch Changes

- Updated dependencies [1937bef]
  - @alran/provider-utils@5.0.24
  - @alran/deepseek@3.0.25
  - @alran/openai@4.0.35

## 4.0.35

### Patch Changes

- Updated dependencies [73d48d0]
- Updated dependencies [bbd9b31]
  - @alran/openai@4.0.34

## 4.0.34

### Patch Changes

- Updated dependencies [e6a93c4]
  - @alran/openai@4.0.33

## 4.0.33

### Patch Changes

- Updated dependencies [3469d0c]
  - @alran/provider@4.0.6
  - @alran/deepseek@3.0.24
  - @alran/openai@4.0.32
  - @alran/provider-utils@5.0.23

## 4.0.32

### Patch Changes

- Updated dependencies [2b60826]
  - @alran/provider-utils@5.0.22
  - @alran/deepseek@3.0.23
  - @alran/openai@4.0.31

## 4.0.31

### Patch Changes

- Updated dependencies [1bec07d]
  - @alran/provider-utils@5.0.21
  - @alran/openai@4.0.30
  - @alran/deepseek@3.0.22

## 4.0.30

### Patch Changes

- Updated dependencies [160ccdb]
  - @alran/provider-utils@5.0.20
  - @alran/deepseek@3.0.21
  - @alran/openai@4.0.29

## 4.0.29

### Patch Changes

- Updated dependencies [79e133c]
  - @alran/provider@4.0.5
  - @alran/deepseek@3.0.20
  - @alran/openai@4.0.28
  - @alran/provider-utils@5.0.19

## 4.0.28

### Patch Changes

- Updated dependencies [5fc7da5]
- Updated dependencies [93b2acd]
  - @alran/provider-utils@5.0.18
  - @alran/deepseek@3.0.19
  - @alran/openai@4.0.27

## 4.0.27

### Patch Changes

- Updated dependencies [f7c4a38]
- Updated dependencies [fa95504]
  - @alran/openai@4.0.26
  - @alran/provider-utils@5.0.17
  - @alran/deepseek@3.0.18

## 4.0.26

### Patch Changes

- Updated dependencies [d8210b6]
- Updated dependencies [beaecb3]
- Updated dependencies [b192878]
  - @alran/provider-utils@5.0.16
  - @alran/openai@4.0.25
  - @alran/deepseek@3.0.17

## 4.0.25

### Patch Changes

- Updated dependencies [1659cd5]
- Updated dependencies [6a5bdff]
  - @alran/provider-utils@5.0.15
  - @alran/deepseek@3.0.16
  - @alran/openai@4.0.24

## 4.0.24

### Patch Changes

- 96a237d: Add blocked domain filters to the OpenAI and Azure Responses API web search tools.
- Updated dependencies [96a237d]
  - @alran/openai@4.0.23

## 4.0.23

### Patch Changes

- Updated dependencies [0c464d9]
- Updated dependencies [c49380c]
  - @alran/provider-utils@5.0.14
  - @alran/openai@4.0.22
  - @alran/deepseek@3.0.15

## 4.0.22

### Patch Changes

- Updated dependencies [1e2f324]
  - @alran/provider@4.0.4
  - @alran/deepseek@3.0.14
  - @alran/openai@4.0.21
  - @alran/provider-utils@5.0.13

## 4.0.21

### Patch Changes

- Updated dependencies [1f6dd3a]
  - @alran/openai@4.0.20

## 4.0.20

### Patch Changes

- Updated dependencies [34c53c0]
  - @alran/openai@4.0.19

## 4.0.19

### Patch Changes

- Updated dependencies [bc43dc2]
  - @alran/openai@4.0.18

## 4.0.18

### Patch Changes

- Updated dependencies [02ffdcb]
- Updated dependencies [76cb673]
  - @alran/provider-utils@5.0.12
  - @alran/deepseek@3.0.13
  - @alran/openai@4.0.17

## 4.0.17

### Patch Changes

- Updated dependencies [cd06458]
- Updated dependencies [75f86f4]
  - @alran/provider-utils@5.0.11
  - @alran/openai@4.0.16
  - @alran/deepseek@3.0.12

## 4.0.16

### Patch Changes

- Updated dependencies [0063c2d]
  - @alran/openai@4.0.15

## 4.0.15

### Patch Changes

- 49ae04d: fix: Azure DeepSeek structured output returns JSON in reasoning with empty text
- Updated dependencies [49ae04d]
  - @alran/deepseek@3.0.11

## 4.0.14

### Patch Changes

- Updated dependencies [31c7be8]
  - @alran/provider-utils@5.0.10
  - @alran/deepseek@3.0.10
  - @alran/openai@4.0.14

## 4.0.13

### Patch Changes

- Updated dependencies [4be62c1]
- Updated dependencies [7805e4a]
- Updated dependencies [7805e4a]
- Updated dependencies [cd12954]
  - @alran/provider-utils@5.0.9
  - @alran/openai@4.0.13
  - @alran/deepseek@3.0.9

## 4.0.12

### Patch Changes

- Updated dependencies [e193290]
- Updated dependencies [e193290]
- Updated dependencies [e193290]
  - @alran/provider-utils@5.0.8
  - @alran/openai@4.0.12
  - @alran/deepseek@3.0.8

## 4.0.11

### Patch Changes

- Updated dependencies [b2b1bb9]
  - @alran/openai@4.0.11

## 4.0.10

### Patch Changes

- Updated dependencies [fdb6d5d]
- Updated dependencies [0f93c57]
  - @alran/openai@4.0.10
  - @alran/provider@4.0.3
  - @alran/deepseek@3.0.7
  - @alran/provider-utils@5.0.7

## 4.0.9

### Patch Changes

- Updated dependencies [ac306ed]
  - @alran/provider-utils@5.0.6
  - @alran/openai@4.0.9
  - @alran/deepseek@3.0.6

## 4.0.8

### Patch Changes

- Updated dependencies [b51ed36]
  - @alran/openai@4.0.8

## 4.0.7

### Patch Changes

- 2f10cdf: fix(azure): use custom base urls if provided
- 5c5c0f5: Add experimental streaming transcription support for transcription models, including OpenAI `gpt-realtime-whisper` and xAI WebSocket STT.
- Updated dependencies [5c5c0f5]
  - @alran/provider@4.0.2
  - @alran/provider-utils@5.0.5
  - @alran/deepseek@3.0.5
  - @alran/openai@4.0.7

## 4.0.6

### Patch Changes

- Updated dependencies [c6f5e62]
  - @alran/provider-utils@5.0.4
  - @alran/deepseek@3.0.4
  - @alran/openai@4.0.6

## 4.0.5

### Patch Changes

- Updated dependencies [8c616f0]
  - @alran/provider-utils@5.0.3
  - @alran/deepseek@3.0.3
  - @alran/openai@4.0.5

## 4.0.4

### Patch Changes

- Updated dependencies [0274f34]
  - @alran/provider@4.0.1
  - @alran/deepseek@3.0.2
  - @alran/openai@4.0.4
  - @alran/provider-utils@5.0.2

## 4.0.3

### Patch Changes

- Updated dependencies [1ead90c]
  - @alran/openai@4.0.3

## 4.0.2

### Patch Changes

- Updated dependencies [6a436e3]
  - @alran/provider-utils@5.0.1
  - @alran/deepseek@3.0.1
  - @alran/openai@4.0.2

## 4.0.1

### Patch Changes

- Updated dependencies [9507724]
  - @alran/openai@4.0.1

## 4.0.0

### Major Changes

- ef992f8: Remove CommonJS exports from all packages. All packages are now ESM-only (`"type": "module"`). Consumers using `require()` must switch to ESM `import` syntax.
- c29a26f: feat(provider): add support for provider references and uploading files as supported per provider
- 8359612: Start v7 pre-release

### Patch Changes

- 9f4dca0: Add Microsoft Entra ID token provider authentication for Azure OpenAI.
- 38fc777: Add AI Gateway hint to provider READMEs
- 83f9d04: feat(openai): upgrade v3 specs to v4
- b23b042: feat(azure): add deepseek model support to azure
- e776fc7: feat(provider/azure):web search tool in the Azure OpenAI Responses API.
- 9f0e36c: trigger release for all packages after provenance setup
- 7fc6bd6: Raise minimum supported Node.js version to 22. Supported versions: 22, 24, and 26.
- 0c4c275: trigger initial canary release
- 9bd6512: feat(provider): change file part data property to be tagged with a type and remove the image part type
- 258c093: chore: ensure consistent import handling and avoid import duplicates or cycles
- b8396f0: trigger initial beta release

## 4.0.0-beta.79

### Patch Changes

- Updated dependencies [0416e3e]
  - @alran/provider@4.0.0-beta.20
  - @alran/deepseek@3.0.0-beta.56
  - @alran/openai@4.0.0-beta.77
  - @alran/provider-utils@5.0.0-beta.50

## 4.0.0-beta.78

### Patch Changes

- Updated dependencies [2c4767d]
  - @alran/openai@4.0.0-beta.76

## 4.0.0-beta.77

### Patch Changes

- Updated dependencies [1772a63]
  - @alran/openai@4.0.0-beta.75

## 4.0.0-beta.76

### Patch Changes

- b8396f0: trigger initial beta release
- Updated dependencies [b8396f0]
  - @alran/deepseek@3.0.0-beta.55
  - @alran/openai@4.0.0-beta.74
  - @alran/provider-utils@5.0.0-beta.49
  - @alran/provider@4.0.0-beta.19

## 4.0.0-canary.75

### Patch Changes

- Updated dependencies [aeda373]
- Updated dependencies [375fdd7]
- Updated dependencies [b4507d5]
  - @alran/provider-utils@5.0.0-canary.48
  - @alran/deepseek@3.0.0-canary.54
  - @alran/openai@4.0.0-canary.73

## 4.0.0-canary.74

### Patch Changes

- Updated dependencies [bae5e2b]
  - @alran/provider-utils@5.0.0-canary.47
  - @alran/deepseek@3.0.0-canary.53
  - @alran/openai@4.0.0-canary.72

## 4.0.0-canary.73

### Patch Changes

- b23b042: feat(azure): add deepseek model support to azure
- Updated dependencies [b23b042]
  - @alran/deepseek@3.0.0-canary.52

## 4.0.0-canary.72

### Patch Changes

- Updated dependencies [ae7f932]
  - @alran/openai@4.0.0-canary.71

## 4.0.0-canary.71

### Patch Changes

- Updated dependencies [6a5800e]
  - @alran/openai@4.0.0-canary.70

## 4.0.0-canary.70

### Patch Changes

- Updated dependencies [ce769dd]
  - @alran/provider@4.0.0-canary.18
  - @alran/openai@4.0.0-canary.69
  - @alran/provider-utils@5.0.0-canary.46

## 4.0.0-canary.69

### Patch Changes

- Updated dependencies [94eba1b]
  - @alran/openai@4.0.0-canary.68

## 4.0.0-canary.68

### Patch Changes

- Updated dependencies [ee798eb]
- Updated dependencies [61bcdb5]
- Updated dependencies [daf6637]
  - @alran/provider-utils@5.0.0-canary.45
  - @alran/openai@4.0.0-canary.67

## 4.0.0-canary.67

### Patch Changes

- 9f4dca0: Add Microsoft Entra ID token provider authentication for Azure OpenAI.

## 4.0.0-canary.66

### Patch Changes

- e776fc7: feat(provider/azure):web search tool in the Azure OpenAI Responses API.
- Updated dependencies [e776fc7]
  - @alran/openai@4.0.0-canary.66

## 4.0.0-canary.65

### Patch Changes

- Updated dependencies [cd3de8b]
  - @alran/openai@4.0.0-canary.65

## 4.0.0-canary.64

### Patch Changes

- Updated dependencies [6c93e36]
- Updated dependencies [f617ac2]
  - @alran/provider-utils@5.0.0-canary.44
  - @alran/openai@4.0.0-canary.64

## 4.0.0-canary.63

### Patch Changes

- Updated dependencies [17b5597]
  - @alran/openai@4.0.0-canary.63

## 4.0.0-canary.62

### Patch Changes

- Updated dependencies [bf837fe]
  - @alran/openai@4.0.0-canary.62

## 4.0.0-canary.61

### Patch Changes

- 7fc6bd6: Raise minimum supported Node.js version to 22. Supported versions: 22, 24, and 26.
- Updated dependencies [7fc6bd6]
  - @alran/openai@4.0.0-canary.61
  - @alran/provider-utils@5.0.0-canary.43
  - @alran/provider@4.0.0-canary.17

## 4.0.0-canary.60

### Patch Changes

- Updated dependencies [a6617c5]
  - @alran/provider-utils@5.0.0-canary.42
  - @alran/openai@4.0.0-canary.60

## 4.0.0-canary.59

### Patch Changes

- Updated dependencies [685cec7]
  - @alran/openai@4.0.0-canary.59

## 4.0.0-canary.58

### Patch Changes

- Updated dependencies [28dfa06]
- Updated dependencies [e93fa91]
  - @alran/provider-utils@5.0.0-canary.41
  - @alran/openai@4.0.0-canary.58

## 4.0.0-canary.57

### Patch Changes

- Updated dependencies [a7de9c9]
  - @alran/provider-utils@5.0.0-canary.40
  - @alran/openai@4.0.0-canary.57

## 4.0.0-canary.56

### Patch Changes

- Updated dependencies [105f95b]
  - @alran/provider-utils@5.0.0-canary.39
  - @alran/openai@4.0.0-canary.56

## 4.0.0-canary.55

### Patch Changes

- Updated dependencies [ca446f8]
  - @alran/provider-utils@5.0.0-canary.38
  - @alran/openai@4.0.0-canary.55

## 4.0.0-canary.54

### Patch Changes

- Updated dependencies [d848405]
  - @alran/provider-utils@5.0.0-canary.37
  - @alran/openai@4.0.0-canary.54

## 4.0.0-canary.53

### Patch Changes

- Updated dependencies [ca39020]
  - @alran/provider-utils@5.0.0-canary.36
  - @alran/openai@4.0.0-canary.53

## 4.0.0-canary.52

### Patch Changes

- Updated dependencies [f634bac]
  - @alran/provider-utils@5.0.0-canary.35
  - @alran/openai@4.0.0-canary.52

## 4.0.0-canary.51

### Patch Changes

- Updated dependencies [69254e0]
- Updated dependencies [3015fc3]
  - @alran/provider-utils@5.0.0-canary.34
  - @alran/openai@4.0.0-canary.51

## 4.0.0-canary.50

### Patch Changes

- Updated dependencies [29e6ac6]
  - @alran/openai@4.0.0-canary.50

## 4.0.0-canary.49

### Patch Changes

- Updated dependencies [2427d88]
- Updated dependencies [7bbc194]
  - @alran/provider-utils@5.0.0-canary.33
  - @alran/openai@4.0.0-canary.49

## 4.0.0-canary.48

### Patch Changes

- Updated dependencies [d6c79e3]
  - @alran/openai@4.0.0-canary.48

## 4.0.0-canary.47

### Patch Changes

- Updated dependencies [5463d0d]
  - @alran/provider-utils@5.0.0-canary.32
  - @alran/provider@4.0.0-canary.16
  - @alran/openai@4.0.0-canary.47

## 4.0.0-canary.46

### Patch Changes

- Updated dependencies [cd9c311]
  - @alran/openai@4.0.0-canary.46

## 4.0.0-canary.45

### Patch Changes

- 0c4c275: trigger initial canary release
- Updated dependencies [0c4c275]
  - @alran/provider-utils@5.0.0-canary.31
  - @alran/provider@4.0.0-canary.15
  - @alran/openai@4.0.0-canary.45

## 4.0.0-beta.44

### Patch Changes

- Updated dependencies [bada0f3]
  - @alran/openai@4.0.0-beta.44

## 4.0.0-beta.43

### Patch Changes

- Updated dependencies [9ea40e0]
  - @alran/openai@4.0.0-beta.43

## 4.0.0-beta.42

### Patch Changes

- Updated dependencies [08d2129]
- Updated dependencies [04e9009]
  - @alran/provider-utils@5.0.0-beta.30
  - @alran/openai@4.0.0-beta.42

## 4.0.0-beta.41

### Patch Changes

- 9bd6512: feat(provider): change file part data property to be tagged with a type and remove the image part type
- 258c093: chore: ensure consistent import handling and avoid import duplicates or cycles
- Updated dependencies [9bd6512]
- Updated dependencies [258c093]
- Updated dependencies [b6783da]
  - @alran/provider-utils@5.0.0-beta.29
  - @alran/provider@4.0.0-beta.14
  - @alran/openai@4.0.0-beta.41

## 4.0.0-beta.40

### Patch Changes

- 9f0e36c: trigger release for all packages after provenance setup
- Updated dependencies [9f0e36c]
  - @alran/openai@4.0.0-beta.40
  - @alran/provider@4.0.0-beta.13
  - @alran/provider-utils@5.0.0-beta.28

## 4.0.0-beta.39

### Patch Changes

- Updated dependencies [785fe16]
- Updated dependencies [67df0a0]
- Updated dependencies [befb78c]
- Updated dependencies [0458559]
- Updated dependencies [58a2ad7]
- Updated dependencies [5852c0a]
- Updated dependencies [fc92055]
- Updated dependencies [f9acbc0]
  - @alran/provider-utils@5.0.0-beta.27
  - @alran/openai@4.0.0-beta.39

## 4.0.0-beta.38

### Patch Changes

- Updated dependencies [2e98477]
- Updated dependencies [bfb756d]
  - @alran/provider-utils@5.0.0-beta.26
  - @alran/openai@4.0.0-beta.38

## 4.0.0-beta.37

### Patch Changes

- Updated dependencies [eea8d98]
  - @alran/provider-utils@5.0.0-beta.25
  - @alran/openai@4.0.0-beta.37

## 4.0.0-beta.36

### Patch Changes

- Updated dependencies [f807e45]
  - @alran/provider-utils@5.0.0-beta.24
  - @alran/openai@4.0.0-beta.36

## 4.0.0-beta.35

### Patch Changes

- Updated dependencies [350ea38]
  - @alran/provider-utils@5.0.0-beta.23
  - @alran/openai@4.0.0-beta.35

## 4.0.0-beta.34

### Patch Changes

- Updated dependencies [083947b]
  - @alran/provider-utils@5.0.0-beta.22
  - @alran/openai@4.0.0-beta.34

## 4.0.0-beta.33

### Patch Changes

- Updated dependencies [add1126]
  - @alran/provider-utils@5.0.0-beta.21
  - @alran/openai@4.0.0-beta.33

## 4.0.0-beta.32

### Patch Changes

- Updated dependencies [0c4ac8a]
  - @alran/openai@4.0.0-beta.32

## 4.0.0-beta.31

### Patch Changes

- Updated dependencies [b3976a2]
- Updated dependencies [ff5eba1]
  - @alran/provider-utils@5.0.0-beta.20
  - @alran/openai@4.0.0-beta.31
  - @alran/provider@4.0.0-beta.12

## 4.0.0-beta.30

### Major Changes

- ef992f8: Remove CommonJS exports from all packages. All packages are now ESM-only (`"type": "module"`). Consumers using `require()` must switch to ESM `import` syntax.

### Patch Changes

- Updated dependencies [ef992f8]
  - @alran/openai@4.0.0-beta.30
  - @alran/provider@4.0.0-beta.11
  - @alran/provider-utils@5.0.0-beta.19

## 4.0.0-beta.29

### Patch Changes

- Updated dependencies [90e2d8a]
  - @alran/provider-utils@5.0.0-beta.18
  - @alran/openai@4.0.0-beta.29

## 4.0.0-beta.28

### Patch Changes

- Updated dependencies [3ae1786]
  - @alran/provider-utils@5.0.0-beta.17
  - @alran/openai@4.0.0-beta.28

## 4.0.0-beta.27

### Patch Changes

- Updated dependencies [176466a]
  - @alran/provider@4.0.0-beta.10
  - @alran/openai@4.0.0-beta.27
  - @alran/provider-utils@5.0.0-beta.16

## 4.0.0-beta.26

### Patch Changes

- Updated dependencies [e311194]
  - @alran/provider@4.0.0-beta.9
  - @alran/openai@4.0.0-beta.26
  - @alran/provider-utils@5.0.0-beta.15

## 4.0.0-beta.25

### Patch Changes

- Updated dependencies [34bd95d]
- Updated dependencies [008271d]
  - @alran/provider@4.0.0-beta.8
  - @alran/openai@4.0.0-beta.25
  - @alran/provider-utils@5.0.0-beta.14

## 4.0.0-beta.24

### Patch Changes

- Updated dependencies [b0c2869]
- Updated dependencies [7e26e81]
  - @alran/provider-utils@5.0.0-beta.13
  - @alran/openai@4.0.0-beta.24

## 4.0.0-beta.23

### Patch Changes

- Updated dependencies [46d1149]
  - @alran/provider-utils@5.0.0-beta.12
  - @alran/openai@4.0.0-beta.23

## 4.0.0-beta.22

### Patch Changes

- Updated dependencies [6fd51c0]
  - @alran/provider-utils@5.0.0-beta.11
  - @alran/provider@4.0.0-beta.7
  - @alran/openai@4.0.0-beta.22

## 4.0.0-beta.21

### Patch Changes

- c29a26f: feat(provider): add support for provider references and uploading files as supported per provider
- Updated dependencies [c29a26f]
  - @alran/provider-utils@5.0.0-beta.10
  - @alran/provider@4.0.0-beta.6
  - @alran/openai@4.0.0-beta.21

## 4.0.0-beta.20

### Patch Changes

- 38fc777: Add AI Gateway hint to provider READMEs
- Updated dependencies [38fc777]
  - @alran/openai@4.0.0-beta.20

## 4.0.0-beta.19

### Patch Changes

- Updated dependencies [2e17091]
  - @alran/provider-utils@5.0.0-beta.9
  - @alran/openai@4.0.0-beta.19

## 4.0.0-beta.18

### Patch Changes

- Updated dependencies [986c6fd]
- Updated dependencies [493295c]
  - @alran/provider-utils@5.0.0-beta.8
  - @alran/openai@4.0.0-beta.18

## 4.0.0-beta.17

### Patch Changes

- Updated dependencies [817a1a6]
  - @alran/openai@4.0.0-beta.17

## 4.0.0-beta.16

### Patch Changes

- Updated dependencies [1f509d4]
  - @alran/provider-utils@5.0.0-beta.7
  - @alran/provider@4.0.0-beta.5
  - @alran/openai@4.0.0-beta.16

## 4.0.0-beta.15

### Patch Changes

- Updated dependencies [365da1a]
  - @alran/openai@4.0.0-beta.15

## 4.0.0-beta.14

### Patch Changes

- Updated dependencies [e6376c2]
  - @alran/openai@4.0.0-beta.14

## 4.0.0-beta.13

### Patch Changes

- Updated dependencies [3887c70]
  - @alran/provider-utils@5.0.0-beta.6
  - @alran/provider@4.0.0-beta.4
  - @alran/openai@4.0.0-beta.13

## 4.0.0-beta.12

### Patch Changes

- Updated dependencies [d9a1e9a]
  - @alran/openai@4.0.0-beta.12

## 4.0.0-beta.11

### Patch Changes

- Updated dependencies [776b617]
  - @alran/provider-utils@5.0.0-beta.5
  - @alran/provider@4.0.0-beta.3
  - @alran/openai@4.0.0-beta.11

## 4.0.0-beta.10

### Patch Changes

- Updated dependencies [61753c3]
  - @alran/provider-utils@5.0.0-beta.4
  - @alran/openai@4.0.0-beta.10

## 4.0.0-beta.9

### Patch Changes

- Updated dependencies [156cdf0]
  - @alran/openai@4.0.0-beta.9

## 4.0.0-beta.8

### Patch Changes

- Updated dependencies [f7d4f01]
  - @alran/provider-utils@5.0.0-beta.3
  - @alran/provider@4.0.0-beta.2
  - @alran/openai@4.0.0-beta.8

## 4.0.0-beta.7

### Patch Changes

- Updated dependencies [5c2a5a2]
  - @alran/provider@4.0.0-beta.1
  - @alran/openai@4.0.0-beta.7
  - @alran/provider-utils@5.0.0-beta.2

## 4.0.0-beta.6

### Patch Changes

- 83f9d04: feat(openai): upgrade v3 specs to v4
- Updated dependencies [83f9d04]
  - @alran/openai@4.0.0-beta.6

## 4.0.0-beta.5

### Patch Changes

- Updated dependencies [ac18f89]
  - @alran/openai@4.0.0-beta.5

## 4.0.0-beta.4

### Patch Changes

- Updated dependencies [a71d345]
  - @alran/openai@4.0.0-beta.4

## 4.0.0-beta.3

### Patch Changes

- Updated dependencies [45b3d76]
- Updated dependencies [f7295cb]
  - @alran/openai@4.0.0-beta.3

## 4.0.0-beta.2

### Patch Changes

- Updated dependencies [531251e]
  - @alran/provider-utils@5.0.0-beta.1
  - @alran/openai@4.0.0-beta.2

## 4.0.0-beta.1

### Patch Changes

- Updated dependencies [7afaece]
  - @alran/openai@4.0.0-beta.1

## 4.0.0-beta.0

### Major Changes

- 8359612: Start v7 pre-release

### Patch Changes

- Updated dependencies [8359612]
  - @alran/openai@4.0.0-beta.0
  - @alran/provider@4.0.0-beta.0
  - @alran/provider-utils@5.0.0-beta.0

## 3.0.42

### Patch Changes

- Updated dependencies [ad4cfc2]
  - @alran/provider-utils@4.0.19
  - @alran/openai@3.0.41

## 3.0.41

### Patch Changes

- Updated dependencies [824b295]
  - @alran/provider-utils@4.0.18
  - @alran/openai@3.0.40

## 3.0.40

### Patch Changes

- Updated dependencies [08336f1]
  - @alran/provider-utils@4.0.17
  - @alran/openai@3.0.39

## 3.0.39

### Patch Changes

- Updated dependencies [64a8fae]
  - @alran/openai@3.0.38

## 3.0.38

### Patch Changes

- Updated dependencies [58bc42d]
  - @alran/openai@3.0.37
  - @alran/provider-utils@4.0.16

## 3.0.37

### Patch Changes

- Updated dependencies [53bdfa5]
  - @alran/openai@3.0.36

## 3.0.36

### Patch Changes

- Updated dependencies [5e18272]
  - @alran/openai@3.0.35

## 3.0.35

### Patch Changes

- Updated dependencies [66a374c]
  - @alran/openai@3.0.34

## 3.0.34

### Patch Changes

- Updated dependencies [624e651]
  - @alran/openai@3.0.33

## 3.0.33

### Patch Changes

- Updated dependencies [0c9395b]
  - @alran/openai@3.0.32

## 3.0.32

### Patch Changes

- Updated dependencies [d5f7312]
  - @alran/openai@3.0.31

## 3.0.31

### Patch Changes

- Updated dependencies [ff12133]
  - @alran/openai@3.0.30

## 3.0.30

### Patch Changes

- Updated dependencies [e2ee705]
  - @alran/openai@3.0.29

## 3.0.29

### Patch Changes

- Updated dependencies [4024a3a]
  - @alran/provider-utils@4.0.15
  - @alran/openai@3.0.28

## 3.0.28

### Patch Changes

- 99fbed8: feat: normalize provider specific model options type names and ensure they are exported
- Updated dependencies [99fbed8]
  - @alran/openai@3.0.27

## 3.0.27

### Patch Changes

- Updated dependencies [7168375]
  - @alran/provider@3.0.8
  - @alran/openai@3.0.26
  - @alran/provider-utils@4.0.14

## 3.0.26

### Patch Changes

- Updated dependencies [53f6731]
  - @alran/provider@3.0.7
  - @alran/openai@3.0.25
  - @alran/provider-utils@4.0.13

## 3.0.25

### Patch Changes

- Updated dependencies [96936e5]
  - @alran/provider-utils@4.0.12
  - @alran/openai@3.0.24

## 3.0.24

### Patch Changes

- Updated dependencies [2810850]
  - @alran/provider-utils@4.0.11
  - @alran/provider@3.0.6
  - @alran/openai@3.0.23

## 3.0.23

### Patch Changes

- 1524271: chore: add skill information to README files
- Updated dependencies [1524271]
  - @alran/openai@3.0.22

## 3.0.22

### Patch Changes

- 3988c08: docs: fix incorrect and outdated provider docs

## 3.0.21

### Patch Changes

- Updated dependencies [2c70b90]
  - @alran/openai@3.0.21

## 3.0.20

### Patch Changes

- Updated dependencies [462ad00]
  - @alran/provider-utils@4.0.10
  - @alran/openai@3.0.20

## 3.0.19

### Patch Changes

- 04c89b1: Provide Responses API providerMetadata types at the message / reasoning level.

  - Export the following types for use in client code:
    - `OpenaiResponsesProviderMetadata`
    - `OpenaiResponsesReasoningProviderMetadata`
    - `AzureResponsesProviderMetadata`
    - `AzureResponsesReasoningProviderMetadata`

- Updated dependencies [04c89b1]
  - @alran/openai@3.0.19

## 3.0.18

### Patch Changes

- 4de5a1d: chore: excluded tests from src folder in npm package
- Updated dependencies [4de5a1d]
  - @alran/openai@3.0.18
  - @alran/provider@3.0.5
  - @alran/provider-utils@4.0.9

## 3.0.17

### Patch Changes

- Updated dependencies [4218f86]
  - @alran/openai@3.0.17

## 3.0.16

### Patch Changes

- 2b8369d: chore: add docs to package dist
- Updated dependencies [2b8369d]
  - @alran/openai@3.0.16

## 3.0.15

### Patch Changes

- 8dc54db: chore: add src folders to package bundle
- Updated dependencies [8dc54db]
  - @alran/openai@3.0.15

## 3.0.14

### Patch Changes

- Updated dependencies [d21d016]
  - @alran/openai@3.0.14

## 3.0.13

### Patch Changes

- Updated dependencies [000fa96]
  - @alran/openai@3.0.13

## 3.0.12

### Patch Changes

- Updated dependencies [5c090e7]
  - @alran/provider@3.0.4
  - @alran/openai@3.0.12
  - @alran/provider-utils@4.0.8

## 3.0.11

### Patch Changes

- Updated dependencies [46f46e4]
  - @alran/provider-utils@4.0.7
  - @alran/openai@3.0.11

## 3.0.10

### Patch Changes

- Updated dependencies [1b11dcb]
  - @alran/provider-utils@4.0.6
  - @alran/provider@3.0.3
  - @alran/openai@3.0.10

## 3.0.9

### Patch Changes

- Updated dependencies [34d1c8a]
  - @alran/provider-utils@4.0.5
  - @alran/openai@3.0.9

## 3.0.8

### Patch Changes

- 330bd92: Fix Responses `code_interpreter` annotations and add typed providerMetadata

  - Align Responses API `code_interpreter` annotation types with the official spec.
  - Add tests to ensure the overlapping parts of the Zod schemas used by `doGenerate` and `doStream` stay in sync.
  - Export the following types for use in client code:
    - `OpenaiResponsesTextProviderMetadata`
    - `OpenaiResponsesSourceDocumentProviderMetadata`
    - `AzureResponsesTextProviderMetadata`
    - `AzureResponsesSourceDocumentProviderMetadata`

- Updated dependencies [330bd92]
  - @alran/openai@3.0.8

## 3.0.7

### Patch Changes

- Updated dependencies [89202fb]
  - @alran/openai@3.0.7

## 3.0.6

### Patch Changes

- Updated dependencies [dc87517]
  - @alran/openai@3.0.6

## 3.0.5

### Patch Changes

- Updated dependencies [d937c8f]
  - @alran/provider@3.0.2
  - @alran/openai@3.0.5
  - @alran/provider-utils@4.0.4

## 3.0.4

### Patch Changes

- Updated dependencies [0b429d4]
  - @alran/provider-utils@4.0.3
  - @alran/openai@3.0.4

## 3.0.3

### Patch Changes

- Updated dependencies [55cd1a4]
  - @alran/openai@3.0.3

## 3.0.2

### Patch Changes

- 863d34f: fix: trigger release to update `@latest`
- Updated dependencies [863d34f]
  - @alran/openai@3.0.2
  - @alran/provider@3.0.1
  - @alran/provider-utils@4.0.2

## 3.0.1

### Patch Changes

- Updated dependencies [29264a3]
  - @alran/provider-utils@4.0.1
  - @alran/openai@3.0.1

## 3.0.0

### Major Changes

- dee8b05: ai SDK 6 beta

### Minor Changes

- 78928cb: release: start 5.1 beta

### Patch Changes

- 0c3b58b: fix(provider): add specificationVersion to ProviderV3
- 68cedbf: Update default Azure Provider to use Responses API
- 046aa3b: feat(provider): speech model v3 spec
- 8d9e8ad: chore(provider): remove generics from EmbeddingModelV3

  Before

  ```ts
  model.textEmbeddingModel("my-model-id");
  ```

  After

  ```ts
  model.embeddingModel("my-model-id");
  ```

- d64ece9: enables image_generation capabilities in the Azure provider through the Responses API.
- 544d4e8: chore(specification): rename v3 provider defined tool to provider tool
- 77f2b20: enables code_interpreter and file_search capabilities in the Azure provider through the Responses API
- 0c4822d: feat: `EmbeddingModelV3`
- e8109d3: feat: tool execution approval
- ed329cb: feat: `Provider-V3`
- 3bd2689: feat: extended token usage
- 1cad0ab: feat: add provider version to user-agent header
- 423ba08: Set the annotations from the Responses API to doStream
- 8dac895: feat: `LanguageModelV3`
- f1eed1c: Support idempotent doGenerate/doStream with pre-supplied result chunks in Responses API tests.
- 9061dc0: feat: image editing
- 3771a27: The default api-version for Microsoft Azure OpenAI has been changed from preview to v1
- 366f50b: chore(provider): add deprecated textEmbeddingModel and textEmbedding aliases
- 4616b86: chore: update zod peer depenedency version
- 64aa48f: Azure OpenAI enabled web-search-preview
- 21e20c0: feat(provider): transcription model v3 spec
- 522f6b8: feat: `ImageModelV3`
- cbf52cd: feat: expose raw finish reason
- 10c1322: fix: moved dependency `@alran/test-server` to devDependencies
- d86b52f: distinguish between OpenAI and Azure in Responses API providerMetadata
- Updated dependencies
  - @alran/provider@3.0.0
  - @alran/openai@3.0.0
  - @alran/provider-utils@4.0.0

## 3.0.0-beta.114

### Patch Changes

- Updated dependencies [475189e]
  - @alran/provider@3.0.0-beta.32
  - @alran/openai@3.0.0-beta.112
  - @alran/provider-utils@4.0.0-beta.59

## 3.0.0-beta.113

### Patch Changes

- Updated dependencies [304222e]
  - @alran/openai@3.0.0-beta.111

## 3.0.0-beta.112

### Patch Changes

- Updated dependencies [2625a04]
  - @alran/provider@3.0.0-beta.31
  - @alran/openai@3.0.0-beta.110
  - @alran/provider-utils@4.0.0-beta.58

## 3.0.0-beta.111

### Patch Changes

- cbf52cd: feat: expose raw finish reason
- Updated dependencies [cbf52cd]
  - @alran/provider@3.0.0-beta.30
  - @alran/openai@3.0.0-beta.109
  - @alran/provider-utils@4.0.0-beta.57

## 3.0.0-beta.110

### Patch Changes

- Updated dependencies [9549c9e]
  - @alran/provider@3.0.0-beta.29
  - @alran/openai@3.0.0-beta.108
  - @alran/provider-utils@4.0.0-beta.56

## 3.0.0-beta.109

### Patch Changes

- Updated dependencies [50b70d6]
  - @alran/provider-utils@4.0.0-beta.55
  - @alran/openai@3.0.0-beta.107

## 3.0.0-beta.108

### Patch Changes

- 9061dc0: feat: image editing
- Updated dependencies [9061dc0]
  - @alran/provider-utils@4.0.0-beta.54
  - @alran/provider@3.0.0-beta.28
  - @alran/openai@3.0.0-beta.106

## 3.0.0-beta.107

### Patch Changes

- Updated dependencies [88574c1]
  - @alran/openai@3.0.0-beta.105

## 3.0.0-beta.106

### Patch Changes

- Updated dependencies [61c52dc]
  - @alran/openai@3.0.0-beta.104

## 3.0.0-beta.105

### Patch Changes

- 366f50b: chore(provider): add deprecated textEmbeddingModel and textEmbedding aliases
- Updated dependencies [366f50b]
  - @alran/provider@3.0.0-beta.27
  - @alran/openai@3.0.0-beta.103
  - @alran/provider-utils@4.0.0-beta.53

## 3.0.0-beta.104

### Patch Changes

- Updated dependencies [763d04a]
  - @alran/provider-utils@4.0.0-beta.52
  - @alran/openai@3.0.0-beta.102

## 3.0.0-beta.103

### Patch Changes

- Updated dependencies
  - @alran/openai@3.0.0-beta.101

## 3.0.0-beta.102

### Patch Changes

- Updated dependencies [c1efac4]
  - @alran/provider-utils@4.0.0-beta.51
  - @alran/openai@3.0.0-beta.100

## 3.0.0-beta.101

### Patch Changes

- Updated dependencies [32223c8]
  - @alran/provider-utils@4.0.0-beta.50
  - @alran/openai@3.0.0-beta.99

## 3.0.0-beta.100

### Patch Changes

- Updated dependencies [83e5744]
  - @alran/provider-utils@4.0.0-beta.49
  - @alran/openai@3.0.0-beta.98

## 3.0.0-beta.99

### Patch Changes

- Updated dependencies [960ec8f]
  - @alran/provider-utils@4.0.0-beta.48
  - @alran/openai@3.0.0-beta.97

## 3.0.0-beta.98

### Patch Changes

- Updated dependencies
  - @alran/openai@3.0.0-beta.96

## 3.0.0-beta.97

### Patch Changes

- Updated dependencies [40dc7fa]
  - @alran/openai@3.0.0-beta.95

## 3.0.0-beta.96

### Patch Changes

- Updated dependencies [f18ef7f]
  - @alran/openai@3.0.0-beta.94

## 3.0.0-beta.95

### Patch Changes

- Updated dependencies [d2039d7]
  - @alran/openai@3.0.0-beta.93

## 3.0.0-beta.94

### Patch Changes

- Updated dependencies [5bf101a]
  - @alran/openai@3.0.0-beta.92

## 3.0.0-beta.93

### Patch Changes

- Updated dependencies [e9e157f]
  - @alran/provider-utils@4.0.0-beta.47
  - @alran/openai@3.0.0-beta.91

## 3.0.0-beta.92

### Patch Changes

- Updated dependencies [81e29ab]
  - @alran/provider-utils@4.0.0-beta.46
  - @alran/openai@3.0.0-beta.90

## 3.0.0-beta.91

### Patch Changes

- 3bd2689: feat: extended token usage
- Updated dependencies [3bd2689]
  - @alran/provider@3.0.0-beta.26
  - @alran/openai@3.0.0-beta.89
  - @alran/provider-utils@4.0.0-beta.45

## 3.0.0-beta.90

### Patch Changes

- Updated dependencies [92c6241]
  - @alran/openai@3.0.0-beta.88

## 3.0.0-beta.89

### Patch Changes

- Updated dependencies [53f3368]
  - @alran/provider@3.0.0-beta.25
  - @alran/openai@3.0.0-beta.87
  - @alran/provider-utils@4.0.0-beta.44

## 3.0.0-beta.88

### Patch Changes

- Updated dependencies [0153bfa]
  - @alran/openai@3.0.0-beta.86

## 3.0.0-beta.87

### Patch Changes

- Updated dependencies [78f813e]
  - @alran/openai@3.0.0-beta.85

## 3.0.0-beta.86

### Patch Changes

- Updated dependencies [dce03c4]
  - @alran/provider-utils@4.0.0-beta.43
  - @alran/provider@3.0.0-beta.24
  - @alran/openai@3.0.0-beta.84

## 3.0.0-beta.85

### Patch Changes

- Updated dependencies [ef739fa]
  - @alran/openai@3.0.0-beta.83

## 3.0.0-beta.84

### Patch Changes

- Updated dependencies [3ed5519]
  - @alran/provider-utils@4.0.0-beta.42
  - @alran/openai@3.0.0-beta.82

## 3.0.0-beta.83

### Patch Changes

- Updated dependencies [cad6445]
  - @alran/openai@3.0.0-beta.81

## 3.0.0-beta.82

### Patch Changes

- Updated dependencies [b60d2e2]
  - @alran/openai@3.0.0-beta.80

## 3.0.0-beta.81

### Patch Changes

- Updated dependencies [1bd7d32]
  - @alran/provider-utils@4.0.0-beta.41
  - @alran/provider@3.0.0-beta.23
  - @alran/openai@3.0.0-beta.79

## 3.0.0-beta.80

### Patch Changes

- Updated dependencies [2c0a758]
  - @alran/openai@3.0.0-beta.78

## 3.0.0-beta.79

### Patch Changes

- Updated dependencies [d270a5d]
  - @alran/openai@3.0.0-beta.77

## 3.0.0-beta.78

### Patch Changes

- Updated dependencies [88edc28]
  - @alran/openai@3.0.0-beta.76

## 3.0.0-beta.77

### Patch Changes

- Updated dependencies [73d9883]
  - @alran/openai@3.0.0-beta.75

## 3.0.0-beta.76

### Patch Changes

- Updated dependencies [88fc415]
  - @alran/openai@3.0.0-beta.74

## 3.0.0-beta.75

### Patch Changes

- 544d4e8: chore(specification): rename v3 provider defined tool to provider tool
- Updated dependencies [544d4e8]
  - @alran/provider-utils@4.0.0-beta.40
  - @alran/provider@3.0.0-beta.22
  - @alran/openai@3.0.0-beta.73

## 3.0.0-beta.74

### Patch Changes

- Updated dependencies [954c356]
  - @alran/provider-utils@4.0.0-beta.39
  - @alran/provider@3.0.0-beta.21
  - @alran/openai@3.0.0-beta.72

## 3.0.0-beta.73

### Patch Changes

- Updated dependencies [03849b0]
  - @alran/provider-utils@4.0.0-beta.38
  - @alran/openai@3.0.0-beta.71

## 3.0.0-beta.72

### Patch Changes

- Updated dependencies [457318b]
  - @alran/provider@3.0.0-beta.20
  - @alran/openai@3.0.0-beta.70
  - @alran/provider-utils@4.0.0-beta.37

## 3.0.0-beta.71

### Patch Changes

- Updated dependencies [1d0de66]
  - @alran/openai@3.0.0-beta.69

## 3.0.0-beta.70

### Patch Changes

- 8d9e8ad: chore(provider): remove generics from EmbeddingModelV3

  Before

  ```ts
  model.textEmbeddingModel("my-model-id");
  ```

  After

  ```ts
  model.embeddingModel("my-model-id");
  ```

- Updated dependencies [8d9e8ad]
  - @alran/provider@3.0.0-beta.19
  - @alran/openai@3.0.0-beta.68
  - @alran/provider-utils@4.0.0-beta.36

## 3.0.0-beta.69

### Patch Changes

- Updated dependencies [10d819b]
  - @alran/provider@3.0.0-beta.18
  - @alran/openai@3.0.0-beta.67
  - @alran/provider-utils@4.0.0-beta.35

## 3.0.0-beta.68

### Patch Changes

- d86b52f: distinguish between OpenAI and Azure in Responses API providerMetadata
- Updated dependencies [d86b52f]
  - @alran/openai@3.0.0-beta.66

## 3.0.0-beta.67

### Patch Changes

- Updated dependencies [38a4035]
  - @alran/openai@3.0.0-beta.65

## 3.0.0-beta.66

### Patch Changes

- Updated dependencies [db913bd]
  - @alran/provider@3.0.0-beta.17
  - @alran/openai@3.0.0-beta.64
  - @alran/provider-utils@4.0.0-beta.34

## 3.0.0-beta.65

### Patch Changes

- 423ba08: Set the annotations from the Responses API to doStream
- Updated dependencies [423ba08]
  - @alran/openai@3.0.0-beta.63

## 3.0.0-beta.64

### Patch Changes

- 64aa48f: Azure OpenAI enabled web-search-preview
- Updated dependencies [64aa48f]
  - @alran/openai@3.0.0-beta.62

## 3.0.0-beta.63

### Patch Changes

- Updated dependencies [23f132b]
  - @alran/openai@3.0.0-beta.61

## 3.0.0-beta.62

### Patch Changes

- Updated dependencies [0877683]
  - @alran/openai@3.0.0-beta.60

## 3.0.0-beta.61

### Patch Changes

- Updated dependencies [d0f1baf]
  - @alran/openai@3.0.0-beta.59

## 3.0.0-beta.60

### Patch Changes

- Updated dependencies [79b4e46]
  - @alran/openai@3.0.0-beta.58

## 3.0.0-beta.59

### Patch Changes

- Updated dependencies [b681d7d]
  - @alran/provider@3.0.0-beta.16
  - @alran/openai@3.0.0-beta.57
  - @alran/provider-utils@4.0.0-beta.33

## 3.0.0-beta.58

### Patch Changes

- Updated dependencies [32d8dbb]
  - @alran/provider-utils@4.0.0-beta.32
  - @alran/openai@3.0.0-beta.56

## 3.0.0-beta.57

### Patch Changes

- 68cedbf: Update default Azure Provider to use Responses API

## 3.0.0-beta.56

### Patch Changes

- Updated dependencies [831b6cc]
  - @alran/openai@3.0.0-beta.55

## 3.0.0-beta.55

### Patch Changes

- Updated dependencies [40d5419]
  - @alran/openai@3.0.0-beta.54

## 3.0.0-beta.54

### Patch Changes

- Updated dependencies [dae2185]
  - @alran/openai@3.0.0-beta.53

## 3.0.0-beta.53

### Patch Changes

- Updated dependencies [348fd10]
  - @alran/openai@3.0.0-beta.52

## 3.0.0-beta.52

### Patch Changes

- Updated dependencies [b82987c]
  - @alran/openai@3.0.0-beta.51

## 3.0.0-beta.51

### Patch Changes

- Updated dependencies [bb36798]
  - @alran/provider@3.0.0-beta.15
  - @alran/openai@3.0.0-beta.50
  - @alran/provider-utils@4.0.0-beta.31

## 3.0.0-beta.50

### Patch Changes

- Updated dependencies [0273b74]
  - @alran/openai@3.0.0-beta.49

## 3.0.0-beta.49

### Patch Changes

- Updated dependencies [60f4775]
  - @alran/openai@3.0.0-beta.48

## 3.0.0-beta.48

### Patch Changes

- Updated dependencies [4f16c37]
  - @alran/provider-utils@4.0.0-beta.30
  - @alran/openai@3.0.0-beta.47

## 3.0.0-beta.47

### Patch Changes

- Updated dependencies [af3780b]
  - @alran/provider@3.0.0-beta.14
  - @alran/openai@3.0.0-beta.46
  - @alran/provider-utils@4.0.0-beta.29

## 3.0.0-beta.46

### Patch Changes

- f1eed1c: Support idempotent doGenerate/doStream with pre-supplied result chunks in Responses API tests.

## 3.0.0-beta.45

### Patch Changes

- Updated dependencies [fd47df5]
  - @alran/openai@3.0.0-beta.45

## 3.0.0-beta.44

### Patch Changes

- Updated dependencies [016b111]
  - @alran/provider-utils@4.0.0-beta.28
  - @alran/openai@3.0.0-beta.44

## 3.0.0-beta.43

### Patch Changes

- Updated dependencies [37c58a0]
  - @alran/provider@3.0.0-beta.13
  - @alran/openai@3.0.0-beta.43
  - @alran/provider-utils@4.0.0-beta.27

## 3.0.0-beta.42

### Patch Changes

- Updated dependencies [d1bdadb]
  - @alran/provider@3.0.0-beta.12
  - @alran/openai@3.0.0-beta.42
  - @alran/provider-utils@4.0.0-beta.26

## 3.0.0-beta.41

### Patch Changes

- Updated dependencies [4c44a5b]
  - @alran/provider@3.0.0-beta.11
  - @alran/openai@3.0.0-beta.41
  - @alran/provider-utils@4.0.0-beta.25

## 3.0.0-beta.40

### Patch Changes

- Updated dependencies [1b982e6]
  - @alran/openai@3.0.0-beta.40

## 3.0.0-beta.39

### Patch Changes

- 0c3b58b: fix(provider): add specificationVersion to ProviderV3
- Updated dependencies [0c3b58b]
  - @alran/provider@3.0.0-beta.10
  - @alran/openai@3.0.0-beta.39
  - @alran/provider-utils@4.0.0-beta.24

## 3.0.0-beta.38

### Patch Changes

- Updated dependencies [a755db5]
  - @alran/provider@3.0.0-beta.9
  - @alran/openai@3.0.0-beta.38
  - @alran/provider-utils@4.0.0-beta.23

## 3.0.0-beta.37

### Patch Changes

- Updated dependencies [e85fa2f]
  - @alran/openai@3.0.0-beta.37

## 3.0.0-beta.36

### Patch Changes

- Updated dependencies [58920e0]
  - @alran/provider-utils@4.0.0-beta.22
  - @alran/openai@3.0.0-beta.36

## 3.0.0-beta.35

### Patch Changes

- Updated dependencies [293a6b7]
  - @alran/provider-utils@4.0.0-beta.21
  - @alran/openai@3.0.0-beta.35

## 3.0.0-beta.34

### Patch Changes

- Updated dependencies [fca786b]
  - @alran/provider-utils@4.0.0-beta.20
  - @alran/openai@3.0.0-beta.34

## 3.0.0-beta.33

### Patch Changes

- Updated dependencies [7756857]
  - @alran/openai@3.0.0-beta.33

## 3.0.0-beta.32

### Patch Changes

- Updated dependencies [3794514]
  - @alran/provider-utils@4.0.0-beta.19
  - @alran/provider@3.0.0-beta.8
  - @alran/openai@3.0.0-beta.32

## 3.0.0-beta.31

### Patch Changes

- Updated dependencies [81d4308]
  - @alran/provider@3.0.0-beta.7
  - @alran/openai@3.0.0-beta.31
  - @alran/provider-utils@4.0.0-beta.18

## 3.0.0-beta.30

### Patch Changes

- Updated dependencies [703459a]
  - @alran/provider-utils@4.0.0-beta.17
  - @alran/openai@3.0.0-beta.30

## 3.0.0-beta.29

### Patch Changes

- Updated dependencies [0b9fdd5]
  - @alran/openai@3.0.0-beta.29

## 3.0.0-beta.28

### Patch Changes

- Updated dependencies [401f561]
  - @alran/openai@3.0.0-beta.28

## 3.0.0-beta.27

### Patch Changes

- Updated dependencies [f1277fe]
  - @alran/openai@3.0.0-beta.27

## 3.0.0-beta.26

### Patch Changes

- Updated dependencies [edc5548]
  - @alran/openai@3.0.0-beta.26

## 3.0.0-beta.25

### Patch Changes

- Updated dependencies [6306603]
  - @alran/provider-utils@4.0.0-beta.16
  - @alran/openai@3.0.0-beta.25

## 3.0.0-beta.24

### Patch Changes

- Updated dependencies [f0b2157]
  - @alran/provider-utils@4.0.0-beta.15
  - @alran/openai@3.0.0-beta.24

## 3.0.0-beta.23

### Patch Changes

- Updated dependencies [3b1d015]
  - @alran/provider-utils@4.0.0-beta.14
  - @alran/openai@3.0.0-beta.23

## 3.0.0-beta.22

### Patch Changes

- Updated dependencies [d116b4b]
  - @alran/provider-utils@4.0.0-beta.13
  - @alran/openai@3.0.0-beta.22

## 3.0.0-beta.21

### Patch Changes

- Updated dependencies [7e32fea]
  - @alran/provider-utils@4.0.0-beta.12
  - @alran/openai@3.0.0-beta.21

## 3.0.0-beta.20

### Patch Changes

- Updated dependencies [68c6187]
  - @alran/openai@3.0.0-beta.20

## 3.0.0-beta.19

### Patch Changes

- Updated dependencies [484aa93]
  - @alran/openai@3.0.0-beta.19

## 3.0.0-beta.18

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@4.0.0-beta.11
  - @alran/openai@3.0.0-beta.18

## 3.0.0-beta.17

### Major Changes

- dee8b05: ai SDK 6 beta

### Patch Changes

- Updated dependencies [dee8b05]
  - @alran/openai@3.0.0-beta.17
  - @alran/provider@3.0.0-beta.6
  - @alran/provider-utils@4.0.0-beta.10

## 2.1.0-beta.16

### Patch Changes

- Updated dependencies [521c537]
  - @alran/provider-utils@3.1.0-beta.9
  - @alran/openai@2.1.0-beta.16

## 2.1.0-beta.15

### Patch Changes

- Updated dependencies [e06565c]
  - @alran/provider-utils@3.1.0-beta.8
  - @alran/openai@2.1.0-beta.15

## 2.1.0-beta.14

### Patch Changes

- Updated dependencies [000e87b]
  - @alran/openai@2.1.0-beta.14

## 2.1.0-beta.13

### Patch Changes

- 3771a27: The default api-version for Microsoft Azure OpenAI has been changed from preview to v1
- Updated dependencies [357cfd7]
  - @alran/openai@2.1.0-beta.13

## 2.1.0-beta.12

### Patch Changes

- 046aa3b: feat(provider): speech model v3 spec
- e8109d3: feat: tool execution approval
- 21e20c0: feat(provider): transcription model v3 spec
- Updated dependencies
  - @alran/provider@2.1.0-beta.5
  - @alran/openai@2.1.0-beta.12
  - @alran/provider-utils@3.1.0-beta.7

## 2.1.0-beta.11

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.1.0-beta.6
  - @alran/provider@2.1.0-beta.4
  - @alran/openai@2.1.0-beta.11

## 2.1.0-beta.10

### Patch Changes

- d64ece9: enables image_generation capabilities in the Azure provider through the Responses API.
- Updated dependencies [d64ece9]
  - @alran/openai@2.1.0-beta.10

## 2.1.0-beta.9

### Patch Changes

- Updated dependencies [9a51b92]
  - @alran/openai@2.1.0-beta.9

## 2.1.0-beta.8

### Patch Changes

- Updated dependencies
  - @alran/openai@2.1.0-beta.8

## 2.1.0-beta.7

### Patch Changes

- 77f2b20: enables code_interpreter and file_search capabilities in the Azure provider through the Responses API
- 8dac895: feat: `LanguageModelV3`
- 10c1322: fix: moved dependency `@alran/test-server` to devDependencies
- Updated dependencies
  - @alran/openai@2.1.0-beta.7
  - @alran/provider-utils@3.1.0-beta.5
  - @alran/provider@2.1.0-beta.3

## 2.1.0-beta.6

### Patch Changes

- Updated dependencies [fe49278]
  - @alran/openai@2.1.0-beta.6

## 2.1.0-beta.5

### Patch Changes

- 4616b86: chore: update zod peer depenedency version
- Updated dependencies [4616b86]
  - @alran/provider-utils@3.1.0-beta.4
  - @alran/openai@2.1.0-beta.5

## 2.1.0-beta.4

### Patch Changes

- ed329cb: feat: `Provider-V3`
- 522f6b8: feat: `ImageModelV3`
- Updated dependencies
  - @alran/provider@2.1.0-beta.2
  - @alran/openai@2.1.0-beta.4
  - @alran/provider-utils@3.1.0-beta.3

## 2.1.0-beta.3

### Patch Changes

- Updated dependencies [2e86082]
  - @alran/openai@2.1.0-beta.3

## 2.1.0-beta.2

### Patch Changes

- 0c4822d: feat: `EmbeddingModelV3`
- 1cad0ab: feat: add provider version to user-agent header
- Updated dependencies
  - @alran/openai@2.1.0-beta.2
  - @alran/provider@2.1.0-beta.1
  - @alran/provider-utils@3.1.0-beta.2

## 2.1.0-beta.1

### Patch Changes

- Updated dependencies
  - @alran/test-server@1.0.0-beta.0
  - @alran/provider-utils@3.1.0-beta.1
  - @alran/openai@2.1.0-beta.1

## 2.1.0-beta.0

### Minor Changes

- 78928cb: release: start 5.1 beta

### Patch Changes

- Updated dependencies [78928cb]
  - @alran/openai@2.1.0-beta.0
  - @alran/provider@2.1.0-beta.0
  - @alran/provider-utils@3.1.0-beta.0

## 2.0.32

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.32

## 2.0.31

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.31

## 2.0.30

### Patch Changes

- Updated dependencies [0294b58]
  - @alran/provider-utils@3.0.9
  - @alran/openai@2.0.30

## 2.0.29

### Patch Changes

- Updated dependencies [4235eb3]
  - @alran/openai@2.0.29

## 2.0.28

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.28

## 2.0.27

### Patch Changes

- Updated dependencies [2338c79]
  - @alran/openai@2.0.27

## 2.0.26

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.26

## 2.0.25

### Patch Changes

- Updated dependencies [fb45ade]
  - @alran/openai@2.0.25

## 2.0.24

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.8
  - @alran/openai@2.0.24

## 2.0.23

### Patch Changes

- Updated dependencies [a9a61b7]
  - @alran/openai@2.0.23

## 2.0.22

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.7
  - @alran/openai@2.0.22

## 2.0.21

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.6
  - @alran/openai@2.0.21

## 2.0.20

### Patch Changes

- Updated dependencies [974de40]
  - @alran/openai@2.0.20

## 2.0.19

### Patch Changes

- Updated dependencies [0857788]
  - @alran/provider-utils@3.0.5
  - @alran/openai@2.0.19

## 2.0.18

### Patch Changes

- Updated dependencies [5e47d00]
  - @alran/openai@2.0.18

## 2.0.17

### Patch Changes

- Updated dependencies [70bb696]
  - @alran/openai@2.0.17

## 2.0.16

### Patch Changes

- Updated dependencies [68751f9]
  - @alran/provider-utils@3.0.4
  - @alran/openai@2.0.16

## 2.0.15

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.15

## 2.0.14

### Patch Changes

- Updated dependencies [7f47105]
  - @alran/openai@2.0.14

## 2.0.13

### Patch Changes

- Updated dependencies [ddc9d99]
  - @alran/openai@2.0.13

## 2.0.12

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.3
  - @alran/openai@2.0.12

## 2.0.11

### Patch Changes

- 097b452: feat(openai, azure): add configurable file ID prefixes for Responses API

  - Added `fileIdPrefixes` option to OpenAI Responses API configuration
  - Azure OpenAI now supports `assistant-` prefixed file IDs (replacing previous `file-` prefix support)
  - OpenAI maintains backward compatibility with default `file-` prefix
  - File ID detection is disabled when `fileIdPrefixes` is undefined, gracefully falling back to base64 processing

- 0853d6b: fix(provider/azure): add deployment-based URL support for transcription compatibility
- Updated dependencies
  - @alran/openai@2.0.11
  - @alran/provider-utils@3.0.2

## 2.0.10

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.10

## 2.0.9

### Patch Changes

- Updated dependencies [8f8a521]
  - @alran/openai@2.0.9

## 2.0.8

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.8

## 2.0.7

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.7

## 2.0.6

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.6

## 2.0.5

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.5

## 2.0.4

### Patch Changes

- Updated dependencies [c9e0f52]
  - @alran/openai@2.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [90d212f]
  - @alran/provider-utils@3.0.1
  - @alran/openai@2.0.3

## 2.0.2

### Patch Changes

- Updated dependencies [63e2016]
  - @alran/openai@2.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [bc45e29]
  - @alran/openai@2.0.1

## 2.0.0

### Major Changes

- d5f588f: AI SDK 5
- 516be5b: ### Move Image Model Settings into generate options

  Image Models no longer have settings. Instead, `maxImagesPerCall` can be passed directly to `generateImage()`. All other image settings can be passed to `providerOptions[provider]`.

  Before

  ```js
  await generateImage({
    model: luma.image("photon-flash-1", {
      maxImagesPerCall: 5,
      pollIntervalMillis: 500,
    }),
    prompt,
    n: 10,
  });
  ```

  After

  ```js
  await generateImage({
    model: luma.image("photon-flash-1"),
    prompt,
    n: 10,
    maxImagesPerCall: 5,
    providerOptions: {
      luma: { pollIntervalMillis: 5 },
    },
  });
  ```

  Pull Request: https://github.com/vercel/ai/pull/6180

### Patch Changes

- c467b38: feat (provider/azure): add OpenAI responses API support
- 004fb17: feat(azure): add speech model support and fix transcription
- 3b13ccf: feat(providers/azure): add transcribe
- e2aceaf: feat: add raw chunk support
- eb173f1: chore (providers): remove model shorthand deprecation warnings
- db72adc: chore(providers/openai): update completion model to use providerOptions
- 9bf7291: chore(providers/openai): enable structuredOutputs by default & switch to provider option
- 9301f86: refactor (image-model): rename `ImageModelV1` to `ImageModelV2`
- 3db5258: update: Azure OpenAI provider to v1 API format
- 4617fab: chore(embedding-models): remove remaining settings
- 52ce942: chore(providers/openai): remove & enable strict compatibility by default
- 205077b: fix: improve Zod compatibility
- Updated dependencies
  - @alran/provider-utils@3.0.0
  - @alran/provider@2.0.0
  - @alran/openai@2.0.0

## 2.0.0-beta.16

### Patch Changes

- Updated dependencies [88a8ee5]
  - @alran/provider-utils@3.0.0-beta.10
  - @alran/openai@2.0.0-beta.16

## 2.0.0-beta.15

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-beta.15
  - @alran/provider@2.0.0-beta.2
  - @alran/provider-utils@3.0.0-beta.9

## 2.0.0-beta.14

### Patch Changes

- 004fb17: feat(azure): add speech model support and fix transcription
- eb173f1: chore (providers): remove model shorthand deprecation warnings
- Updated dependencies
  - @alran/openai@2.0.0-beta.14
  - @alran/provider-utils@3.0.0-beta.8

## 2.0.0-beta.13

### Patch Changes

- Updated dependencies [e7fcc86]
  - @alran/provider-utils@3.0.0-beta.7
  - @alran/openai@2.0.0-beta.13

## 2.0.0-beta.12

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-beta.12
  - @alran/provider-utils@3.0.0-beta.6

## 2.0.0-beta.11

### Patch Changes

- 3db5258: update: Azure OpenAI provider to v1 API format
- Updated dependencies
  - @alran/provider-utils@3.0.0-beta.5
  - @alran/openai@2.0.0-beta.11

## 2.0.0-beta.10

### Patch Changes

- 205077b: fix: improve Zod compatibility
- Updated dependencies
  - @alran/openai@2.0.0-beta.10
  - @alran/provider-utils@3.0.0-beta.4

## 2.0.0-beta.9

### Patch Changes

- Updated dependencies [faea29f]
  - @alran/openai@2.0.0-beta.9

## 2.0.0-beta.8

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-beta.3
  - @alran/openai@2.0.0-beta.8

## 2.0.0-beta.7

### Patch Changes

- Updated dependencies [209256d]
  - @alran/openai@2.0.0-beta.7

## 2.0.0-beta.6

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-beta.6

## 2.0.0-beta.5

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-beta.5

## 2.0.0-beta.4

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-beta.4

## 2.0.0-beta.3

### Patch Changes

- Updated dependencies [efc3a62]
  - @alran/openai@2.0.0-beta.3

## 2.0.0-beta.2

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-beta.2
  - @alran/openai@2.0.0-beta.2

## 2.0.0-beta.1

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-beta.1
  - @alran/provider-utils@3.0.0-beta.1
  - @alran/openai@2.0.0-beta.1

## 2.0.0-alpha.15

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-alpha.15
  - @alran/provider-utils@3.0.0-alpha.15
  - @alran/openai@2.0.0-alpha.15

## 2.0.0-alpha.14

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-alpha.14
  - @alran/openai@2.0.0-alpha.14
  - @alran/provider-utils@3.0.0-alpha.14

## 2.0.0-alpha.13

### Patch Changes

- Updated dependencies [68ecf2f]
  - @alran/provider@2.0.0-alpha.13
  - @alran/openai@2.0.0-alpha.13
  - @alran/provider-utils@3.0.0-alpha.13

## 2.0.0-alpha.12

### Patch Changes

- e2aceaf: feat: add raw chunk support
- Updated dependencies
  - @alran/openai@2.0.0-alpha.12
  - @alran/provider@2.0.0-alpha.12
  - @alran/provider-utils@3.0.0-alpha.12

## 2.0.0-alpha.11

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-alpha.11
  - @alran/provider@2.0.0-alpha.11
  - @alran/provider-utils@3.0.0-alpha.11

## 2.0.0-alpha.10

### Patch Changes

- Updated dependencies [c4df419]
  - @alran/provider@2.0.0-alpha.10
  - @alran/openai@2.0.0-alpha.10
  - @alran/provider-utils@3.0.0-alpha.10

## 2.0.0-alpha.9

### Patch Changes

- Updated dependencies [811dff3]
  - @alran/provider@2.0.0-alpha.9
  - @alran/openai@2.0.0-alpha.9
  - @alran/provider-utils@3.0.0-alpha.9

## 2.0.0-alpha.8

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-alpha.8
  - @alran/provider@2.0.0-alpha.8
  - @alran/openai@2.0.0-alpha.8

## 2.0.0-alpha.7

### Patch Changes

- Updated dependencies [5c56081]
  - @alran/provider@2.0.0-alpha.7
  - @alran/openai@2.0.0-alpha.7
  - @alran/provider-utils@3.0.0-alpha.7

## 2.0.0-alpha.6

### Patch Changes

- Updated dependencies [0d2c085]
  - @alran/provider@2.0.0-alpha.6
  - @alran/openai@2.0.0-alpha.6
  - @alran/provider-utils@3.0.0-alpha.6

## 2.0.0-alpha.4

### Patch Changes

- Updated dependencies [dc714f3]
  - @alran/provider@2.0.0-alpha.4
  - @alran/openai@2.0.0-alpha.4
  - @alran/provider-utils@3.0.0-alpha.4

## 2.0.0-alpha.3

### Patch Changes

- Updated dependencies [6b98118]
  - @alran/provider@2.0.0-alpha.3
  - @alran/openai@2.0.0-alpha.3
  - @alran/provider-utils@3.0.0-alpha.3

## 2.0.0-alpha.2

### Patch Changes

- Updated dependencies [26535e0]
  - @alran/provider@2.0.0-alpha.2
  - @alran/openai@2.0.0-alpha.2
  - @alran/provider-utils@3.0.0-alpha.2

## 2.0.0-alpha.1

### Patch Changes

- Updated dependencies [3f2f00c]
  - @alran/provider@2.0.0-alpha.1
  - @alran/openai@2.0.0-alpha.1
  - @alran/provider-utils@3.0.0-alpha.1

## 2.0.0-canary.21

### Patch Changes

- Updated dependencies [faf8446]
  - @alran/provider-utils@3.0.0-canary.19
  - @alran/openai@2.0.0-canary.20

## 2.0.0-canary.20

### Patch Changes

- Updated dependencies [40acf9b]
  - @alran/provider-utils@3.0.0-canary.18
  - @alran/openai@2.0.0-canary.19

## 2.0.0-canary.19

### Major Changes

- 516be5b: ### Move Image Model Settings into generate options

  Image Models no longer have settings. Instead, `maxImagesPerCall` can be passed directly to `generateImage()`. All other image settings can be passed to `providerOptions[provider]`.

  Before

  ```js
  await generateImage({
    model: luma.image("photon-flash-1", {
      maxImagesPerCall: 5,
      pollIntervalMillis: 500,
    }),
    prompt,
    n: 10,
  });
  ```

  After

  ```js
  await generateImage({
    model: luma.image("photon-flash-1"),
    prompt,
    n: 10,
    maxImagesPerCall: 5,
    providerOptions: {
      luma: { pollIntervalMillis: 5 },
    },
  });
  ```

  Pull Request: https://github.com/vercel/ai/pull/6180

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-canary.18
  - @alran/provider-utils@3.0.0-canary.17

## 2.0.0-canary.18

### Patch Changes

- 52ce942: chore(providers/openai): remove & enable strict compatibility by default
- Updated dependencies
  - @alran/openai@2.0.0-canary.17
  - @alran/provider-utils@3.0.0-canary.16

## 2.0.0-canary.17

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.15
  - @alran/provider@2.0.0-canary.14
  - @alran/openai@2.0.0-canary.16

## 2.0.0-canary.16

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.14
  - @alran/openai@2.0.0-canary.15
  - @alran/provider@2.0.0-canary.13

## 2.0.0-canary.15

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.12
  - @alran/provider-utils@3.0.0-canary.13
  - @alran/openai@2.0.0-canary.14

## 2.0.0-canary.14

### Patch Changes

- 9bf7291: chore(providers/openai): enable structuredOutputs by default & switch to provider option
- 4617fab: chore(embedding-models): remove remaining settings
- Updated dependencies
  - @alran/openai@2.0.0-canary.13
  - @alran/provider@2.0.0-canary.11
  - @alran/provider-utils@3.0.0-canary.12

## 2.0.0-canary.13

### Patch Changes

- db72adc: chore(providers/openai): update completion model to use providerOptions
- 9301f86: refactor (image-model): rename `ImageModelV1` to `ImageModelV2`
- Updated dependencies
  - @alran/openai@2.0.0-canary.12
  - @alran/provider-utils@3.0.0-canary.11
  - @alran/provider@2.0.0-canary.10

## 2.0.0-canary.12

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.9
  - @alran/openai@2.0.0-canary.11
  - @alran/provider-utils@3.0.0-canary.10

## 2.0.0-canary.11

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.8
  - @alran/openai@2.0.0-canary.10
  - @alran/provider-utils@3.0.0-canary.9

## 2.0.0-canary.10

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-canary.9

## 2.0.0-canary.9

### Patch Changes

- 3b13ccf: feat(providers/azure): add transcribe
- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.8
  - @alran/provider@2.0.0-canary.7
  - @alran/openai@2.0.0-canary.8

## 2.0.0-canary.8

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.6
  - @alran/openai@2.0.0-canary.7
  - @alran/provider-utils@3.0.0-canary.7

## 2.0.0-canary.7

### Patch Changes

- Updated dependencies
  - @alran/openai@2.0.0-canary.6
  - @alran/provider@2.0.0-canary.5
  - @alran/provider-utils@3.0.0-canary.6

## 2.0.0-canary.6

### Patch Changes

- Updated dependencies [6f6bb89]
  - @alran/provider@2.0.0-canary.4
  - @alran/openai@2.0.0-canary.5
  - @alran/provider-utils@3.0.0-canary.5

## 2.0.0-canary.5

### Patch Changes

- Updated dependencies [d1a1aa1]
  - @alran/provider@2.0.0-canary.3
  - @alran/openai@2.0.0-canary.4
  - @alran/provider-utils@3.0.0-canary.4

## 2.0.0-canary.4

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.3
  - @alran/provider@2.0.0-canary.2
  - @alran/openai@2.0.0-canary.3

## 2.0.0-canary.3

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.1
  - @alran/openai@2.0.0-canary.2
  - @alran/provider-utils@3.0.0-canary.2

## 2.0.0-canary.2

### Patch Changes

- c467b38: feat (provider/azure): add OpenAI responses API support

## 2.0.0-canary.1

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.1
  - @alran/openai@2.0.0-canary.1

## 2.0.0-canary.0

### Major Changes

- d5f588f: AI SDK 5

### Patch Changes

- Updated dependencies [d5f588f]
  - @alran/provider-utils@3.0.0-canary.0
  - @alran/openai@2.0.0-canary.0
  - @alran/provider@2.0.0-canary.0

## 1.3.6

### Patch Changes

- Updated dependencies [28be004]
  - @alran/provider-utils@2.2.3
  - @alran/openai@1.3.6

## 1.3.5

### Patch Changes

- Updated dependencies
  - @alran/openai@1.3.5
  - @alran/provider-utils@2.2.2

## 1.3.4

### Patch Changes

- Updated dependencies [b520dba]
  - @alran/openai@1.3.4

## 1.3.3

### Patch Changes

- Updated dependencies [24befd8]
  - @alran/openai@1.3.3

## 1.3.2

### Patch Changes

- Updated dependencies [db15028]
  - @alran/openai@1.3.2

## 1.3.1

### Patch Changes

- Updated dependencies [f10f0fa]
  - @alran/provider-utils@2.2.1
  - @alran/openai@1.3.1

## 1.3.0

### Minor Changes

- 5bc638d: AI SDK 4.2

### Patch Changes

- Updated dependencies [5bc638d]
  - @alran/openai@1.3.0
  - @alran/provider@1.1.0
  - @alran/provider-utils@2.2.0

## 1.2.8

### Patch Changes

- Updated dependencies [9f4f1bc]
  - @alran/openai@1.2.8

## 1.2.7

### Patch Changes

- Updated dependencies [d0c4659]
  - @alran/provider-utils@2.1.15
  - @alran/openai@1.2.7

## 1.2.6

### Patch Changes

- Updated dependencies [0bd5bc6]
  - @alran/provider@1.0.12
  - @alran/openai@1.2.6
  - @alran/provider-utils@2.1.14

## 1.2.5

### Patch Changes

- Updated dependencies [2e1101a]
  - @alran/provider@1.0.11
  - @alran/openai@1.2.5
  - @alran/provider-utils@2.1.13

## 1.2.4

### Patch Changes

- Updated dependencies [523f128]
  - @alran/openai@1.2.4

## 1.2.3

### Patch Changes

- Updated dependencies [1531959]
  - @alran/provider-utils@2.1.12
  - @alran/openai@1.2.3

## 1.2.2

### Patch Changes

- Updated dependencies [e3a389e]
  - @alran/openai@1.2.2

## 1.2.1

### Patch Changes

- Updated dependencies [e1d3d42]
  - @alran/provider@1.0.10
  - @alran/openai@1.2.1
  - @alran/provider-utils@2.1.11

## 1.2.0

### Minor Changes

- ede6d1b: feat (provider/azure): Add Azure image model support

### Patch Changes

- Updated dependencies [ede6d1b]
  - @alran/openai@1.2.0

## 1.1.15

### Patch Changes

- Updated dependencies [d8216f8]
  - @alran/openai@1.1.15

## 1.1.14

### Patch Changes

- Updated dependencies [ddf9740]
  - @alran/provider@1.0.9
  - @alran/openai@1.1.14
  - @alran/provider-utils@2.1.10

## 1.1.13

### Patch Changes

- Updated dependencies [2761f06]
  - @alran/provider@1.0.8
  - @alran/openai@1.1.13
  - @alran/provider-utils@2.1.9

## 1.1.12

### Patch Changes

- Updated dependencies [ea159cb]
  - @alran/openai@1.1.12

## 1.1.11

### Patch Changes

- Updated dependencies [2e898b4]
  - @alran/provider-utils@2.1.8
  - @alran/openai@1.1.11

## 1.1.10

### Patch Changes

- Updated dependencies [3ff4ef8]
  - @alran/provider-utils@2.1.7
  - @alran/openai@1.1.10

## 1.1.9

### Patch Changes

- Updated dependencies [c55b81a]
  - @alran/openai@1.1.9

## 1.1.8

### Patch Changes

- Updated dependencies [161be90]
  - @alran/openai@1.1.8

## 1.1.7

### Patch Changes

- Updated dependencies [0a2f026]
  - @alran/openai@1.1.7

## 1.1.6

### Patch Changes

- Updated dependencies [d89c3b9]
  - @alran/provider@1.0.7
  - @alran/openai@1.1.6
  - @alran/provider-utils@2.1.6

## 1.1.5

### Patch Changes

- Updated dependencies [3a602ca]
  - @alran/provider-utils@2.1.5
  - @alran/openai@1.1.5

## 1.1.4

### Patch Changes

- Updated dependencies [066206e]
  - @alran/provider-utils@2.1.4
  - @alran/openai@1.1.4

## 1.1.3

### Patch Changes

- Updated dependencies [39e5c1f]
  - @alran/provider-utils@2.1.3
  - @alran/openai@1.1.3

## 1.1.2

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@2.1.2
  - @alran/openai@1.1.2
  - @alran/provider@1.0.6

## 1.1.1

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@2.1.1
  - @alran/openai@1.1.1
  - @alran/provider@1.0.5

## 1.1.0

### Minor Changes

- 62ba5ad: release: AI SDK 4.1

### Patch Changes

- Updated dependencies [62ba5ad]
  - @alran/openai@1.1.0
  - @alran/provider-utils@2.1.0

## 1.0.22

### Patch Changes

- Updated dependencies [00114c5]
  - @alran/provider-utils@2.0.8
  - @alran/openai@1.0.20

## 1.0.21

### Patch Changes

- Updated dependencies [218d001]
  - @alran/openai@1.0.19

## 1.0.20

### Patch Changes

- Updated dependencies [fe816e4]
  - @alran/openai@1.0.18

## 1.0.19

### Patch Changes

- Updated dependencies
  - @alran/openai@1.0.17

## 1.0.18

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@2.0.7
  - @alran/openai@1.0.16

## 1.0.17

### Patch Changes

- Updated dependencies
  - @alran/openai@1.0.15

## 1.0.16

### Patch Changes

- Updated dependencies
  - @alran/openai@1.0.14
  - @alran/provider@1.0.4
  - @alran/provider-utils@2.0.6

## 1.0.15

### Patch Changes

- Updated dependencies [b19aa82]
  - @alran/openai@1.0.13

## 1.0.14

### Patch Changes

- Updated dependencies [a4241ff]
  - @alran/openai@1.0.12

## 1.0.13

### Patch Changes

- 5ed5e45: chore (config): Use ts-library.json tsconfig for no-UI libs.
- Updated dependencies [5ed5e45]
  - @alran/provider-utils@2.0.5
  - @alran/provider@1.0.3
  - @alran/openai@1.0.11

## 1.0.12

### Patch Changes

- Updated dependencies [d4fad4e]
  - @alran/openai@1.0.10

## 1.0.11

### Patch Changes

- Updated dependencies
  - @alran/openai@1.0.9

## 1.0.10

### Patch Changes

- Updated dependencies [09a9cab]
  - @alran/provider@1.0.2
  - @alran/openai@1.0.8
  - @alran/provider-utils@2.0.4

## 1.0.9

### Patch Changes

- Updated dependencies [0984f0b]
  - @alran/provider-utils@2.0.3
  - @alran/openai@1.0.7

## 1.0.8

### Patch Changes

- Updated dependencies [a9a19cb]
  - @alran/openai@1.0.6

## 1.0.7

### Patch Changes

- Updated dependencies [fc18132]
  - @alran/openai@1.0.5

## 1.0.6

### Patch Changes

- 153c563: feat (provider/azure): add api version provider option

## 1.0.5

### Patch Changes

- Updated dependencies [b446ae5]
  - @alran/provider@1.0.1
  - @alran/openai@1.0.4
  - @alran/provider-utils@2.0.2

## 1.0.4

### Patch Changes

- Updated dependencies [b748dfb]
  - @alran/openai@1.0.3

## 1.0.3

### Patch Changes

- Updated dependencies [c3ab5de]
  - @alran/provider-utils@2.0.1
  - @alran/openai@1.0.2

## 1.0.2

### Patch Changes

- 700b2be: chore (provider/azure): update Azure OpenAI API version to 2024-10-01-preview

## 1.0.1

### Patch Changes

- Updated dependencies [5e6419a]
  - @alran/openai@1.0.1

## 1.0.0

### Major Changes

- 66060f7: chore (release): bump major version to 4.0

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@2.0.0
  - @alran/provider@1.0.0
  - @alran/openai@1.0.0

## 1.0.0-canary.3

### Patch Changes

- Updated dependencies [8426f55]
  - @alran/provider-utils@2.0.0-canary.3
  - @alran/openai@1.0.0-canary.3

## 1.0.0-canary.2

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@2.0.0-canary.2
  - @alran/openai@1.0.0-canary.2

## 1.0.0-canary.1

### Patch Changes

- Updated dependencies
  - @alran/openai@1.0.0-canary.1
  - @alran/provider-utils@2.0.0-canary.1

## 1.0.0-canary.0

### Major Changes

- 66060f7: chore (release): bump major version to 4.0

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@2.0.0-canary.0
  - @alran/provider@1.0.0-canary.0
  - @alran/openai@1.0.0-canary.0

## 0.0.52

### Patch Changes

- Updated dependencies [0bc4115]
  - @alran/openai@0.0.72

## 0.0.51

### Patch Changes

- Updated dependencies [54a3a59]
  - @alran/openai@0.0.71

## 0.0.50

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@1.0.22
  - @alran/provider@0.0.26
  - @alran/openai@0.0.70

## 0.0.49

### Patch Changes

- Updated dependencies [b9b0d7b]
  - @alran/provider@0.0.25
  - @alran/openai@0.0.69
  - @alran/provider-utils@1.0.21

## 0.0.48

### Patch Changes

- Updated dependencies [741ca51]
  - @alran/openai@0.0.68

## 0.0.47

### Patch Changes

- 861fb35: fix (provider/azure): support token usage information when streaming

## 0.0.46

### Patch Changes

- Updated dependencies [39fccee]
  - @alran/openai@0.0.67

## 0.0.45

### Patch Changes

- Updated dependencies [3f29c10]
  - @alran/openai@0.0.66

## 0.0.44

### Patch Changes

- Updated dependencies [e8aed44]
  - @alran/openai@0.0.65

## 0.0.43

### Patch Changes

- Updated dependencies [5aa576d]
  - @alran/openai@0.0.64

## 0.0.42

### Patch Changes

- 9994f55: chore (provider/azure): update Azure OpenAI API version to 2024-08-01-preview

## 0.0.41

### Patch Changes

- Updated dependencies [d595d0d]
  - @alran/provider@0.0.24
  - @alran/openai@0.0.63
  - @alran/provider-utils@1.0.20

## 0.0.40

### Patch Changes

- Updated dependencies [7efa867]
  - @alran/openai@0.0.62

## 0.0.39

### Patch Changes

- Updated dependencies [8132a60]
  - @alran/openai@0.0.61

## 0.0.38

### Patch Changes

- Updated dependencies [273f696]
  - @alran/provider-utils@1.0.19
  - @alran/openai@0.0.60

## 0.0.37

### Patch Changes

- Updated dependencies [a0991ec]
  - @alran/openai@0.0.59

## 0.0.36

### Patch Changes

- Updated dependencies [e0c36bd]
  - @alran/openai@0.0.58

## 0.0.35

### Patch Changes

- Updated dependencies [d1aaeae]
  - @alran/openai@0.0.57

## 0.0.34

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@1.0.18
  - @alran/provider@0.0.23
  - @alran/openai@0.0.56

## 0.0.33

### Patch Changes

- Updated dependencies [28cbf2e]
  - @alran/openai@0.0.55

## 0.0.32

### Patch Changes

- 26515cb: feat (ai/provider): introduce ProviderV1 specification
- Updated dependencies [26515cb]
  - @alran/provider@0.0.22
  - @alran/openai@0.0.54
  - @alran/provider-utils@1.0.17

## 0.0.31

### Patch Changes

- Updated dependencies [09f895f]
  - @alran/provider-utils@1.0.16
  - @alran/openai@0.0.53

## 0.0.30

### Patch Changes

- Updated dependencies [d5b6a15]
  - @alran/openai@0.0.52

## 0.0.29

### Patch Changes

- Updated dependencies [d67fa9c]
  - @alran/provider-utils@1.0.15
  - @alran/openai@0.0.51

## 0.0.28

### Patch Changes

- Updated dependencies [f2c025e]
  - @alran/provider@0.0.21
  - @alran/openai@0.0.50
  - @alran/provider-utils@1.0.14

## 0.0.27

### Patch Changes

- Updated dependencies [f42d9bd]
  - @alran/openai@0.0.49

## 0.0.26

### Patch Changes

- Updated dependencies [6ac355e]
  - @alran/provider@0.0.20
  - @alran/openai@0.0.48
  - @alran/provider-utils@1.0.13

## 0.0.25

### Patch Changes

- dd712ac: fix: use FetchFunction type to prevent self-reference
- Updated dependencies
  - @alran/openai@0.0.47
  - @alran/provider-utils@1.0.12

## 0.0.24

### Patch Changes

- Updated dependencies
  - @alran/openai@0.0.46
  - @alran/provider@0.0.19
  - @alran/provider-utils@1.0.11

## 0.0.23

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@1.0.10
  - @alran/provider@0.0.18
  - @alran/openai@0.0.45

## 0.0.22

### Patch Changes

- Updated dependencies [029af4c]
  - @alran/provider@0.0.17
  - @alran/openai@0.0.44
  - @alran/provider-utils@1.0.9

## 0.0.21

### Patch Changes

- Updated dependencies
  - @alran/provider@0.0.16
  - @alran/openai@0.0.43
  - @alran/provider-utils@1.0.8

## 0.0.20

### Patch Changes

- Updated dependencies [96aed25]
  - @alran/provider@0.0.15
  - @alran/openai@0.0.42
  - @alran/provider-utils@1.0.7

## 0.0.19

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@1.0.6
  - @alran/openai@0.0.41

## 0.0.18

### Patch Changes

- b99180b5: feat (provider/azure): update Azure API version to 2024-06-01

## 0.0.17

### Patch Changes

- Updated dependencies [a8d1c9e9]
  - @alran/provider-utils@1.0.5
  - @alran/provider@0.0.14
  - @alran/openai@0.0.40

## 0.0.16

### Patch Changes

- Updated dependencies [4f88248f]
  - @alran/provider-utils@1.0.4
  - @alran/openai@0.0.39

## 0.0.15

### Patch Changes

- Updated dependencies
  - @alran/provider@0.0.13
  - @alran/openai@0.0.38
  - @alran/provider-utils@1.0.3

## 0.0.14

### Patch Changes

- 68066fea: feat (provider/azure): add baseURL configuration option

## 0.0.13

### Patch Changes

- Updated dependencies [89947fc5]
  - @alran/openai@0.0.37

## 0.0.12

### Patch Changes

- Updated dependencies [b7290943]
  - @alran/provider@0.0.12
  - @alran/openai@0.0.36
  - @alran/provider-utils@1.0.2

## 0.0.11

### Patch Changes

- Updated dependencies [d481729f]
  - @alran/provider-utils@1.0.1
  - @alran/openai@0.0.35

## 0.0.10

### Patch Changes

- 5edc6110: feat (ai/core): add custom request header support
- Updated dependencies
  - @alran/provider@0.0.11
  - @alran/openai@0.0.34
  - @alran/provider-utils@1.0.0

## 0.0.9

### Patch Changes

- Updated dependencies [02f6a088]
  - @alran/provider-utils@0.0.16
  - @alran/openai@0.0.33

## 0.0.8

### Patch Changes

- Updated dependencies [1b37b8b9]
  - @alran/openai@0.0.32

## 0.0.7

### Patch Changes

- eba071dd: feat (@alran/azure): add azure openai completion support
- 1ea890fe: feat (@alran/azure): add azure openai completion support
- Updated dependencies
  - @alran/openai@0.0.31

## 0.0.6

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@0.0.15
  - @alran/openai@0.0.30

## 0.0.5

### Patch Changes

- 4728c37f: feat (core): add text embedding model support to provider registry
- 7910ae84: feat (providers): support custom fetch implementations
- Updated dependencies
  - @alran/openai@0.0.29
  - @alran/provider-utils@0.0.14

## 0.0.4

### Patch Changes

- Updated dependencies [f9db8fd6]
  - @alran/openai@0.0.28

## 0.0.3

### Patch Changes

- Updated dependencies [fc9552ec]
  - @alran/openai@0.0.27

## 0.0.2

### Patch Changes

- Updated dependencies [7530f861]
  - @alran/openai@0.0.26

## 0.0.1

### Patch Changes

- 8b1362a7: feat (@alran/azure): add Azure OpenAI provider
- Updated dependencies [8b1362a7]
  - @alran/openai@0.0.25
