# @alran/fireworks

## 3.0.101

### Patch Changes

- 02d3239: Prepare the independent Alran/Ottili AI SDK source fork and its initial package releases.
- Updated dependencies [02d3239]
  - @alran/openai-compatible@3.0.97
  - @alran/provider@4.0.40
  - @alran/provider-utils@5.0.86

## 3.0.100

### Patch Changes

- Updated dependencies [80d778a]
  - @alran/provider-utils@5.0.85
  - @alran/openai-compatible@3.0.96

## 3.0.99

### Patch Changes

- Updated dependencies [aa7cb79]
  - @alran/provider-utils@5.0.84
  - @alran/openai-compatible@3.0.95

## 3.0.98

### Patch Changes

- Updated dependencies [1d2c2ff]
  - @alran/provider-utils@5.0.83
  - @alran/openai-compatible@3.0.94

## 3.0.97

### Patch Changes

- Updated dependencies [10ff0b1]
- Updated dependencies [e878ab3]
- Updated dependencies [d99098a]
  - @alran/provider@4.0.39
  - @alran/provider-utils@5.0.82
  - @alran/openai-compatible@3.0.93

## 3.0.96

### Patch Changes

- f5fc6ba: Derive known model ID suggestions from each provider's model catalog declarations so catalog updates automatically update autocomplete, while preserving existing suggestions, endpoint-specific model lists, and support for custom model IDs.

## 3.0.95

### Patch Changes

- Updated dependencies [6d50947]
  - @alran/provider-utils@5.0.81
  - @alran/openai-compatible@3.0.92

## 3.0.94

### Patch Changes

- Updated dependencies [2ebc78b]
- Updated dependencies [2ebc78b]
- Updated dependencies [cb4fa52]
  - @alran/openai-compatible@3.0.91
  - @alran/provider-utils@5.0.80
  - @alran/provider@4.0.38

## 3.0.93

### Patch Changes

- Updated dependencies [4311fa1]
- Updated dependencies [4311fa1]
  - @alran/provider-utils@5.0.79
  - @alran/openai-compatible@3.0.90

## 3.0.92

### Patch Changes

- Updated dependencies [88b9575]
  - @alran/provider-utils@5.0.78
  - @alran/openai-compatible@3.0.89

## 3.0.91

### Patch Changes

- Updated dependencies [9f37b45]
- Updated dependencies [c9c6402]
  - @alran/provider-utils@5.0.77
  - @alran/openai-compatible@3.0.88

## 3.0.90

### Patch Changes

- Updated dependencies [6400cf8]
- Updated dependencies [f608c05]
- Updated dependencies [cab9c1f]
- Updated dependencies [c70adf6]
  - @alran/provider-utils@5.0.76
  - @alran/openai-compatible@3.0.87
  - @alran/provider@4.0.37

## 3.0.89

### Patch Changes

- a60ddb4: Refactor Fireworks model ID logic into a model catalog that declares capabilities and provider options, and generate provider capability documentation from it. Request behavior is unchanged.
- Updated dependencies [b63c06a]
- Updated dependencies [646a7e3]
  - @alran/openai-compatible@3.0.86

## 3.0.88

### Patch Changes

- Updated dependencies [36802d4]
- Updated dependencies [e0143b0]
- Updated dependencies [934100c]
- Updated dependencies [add01ab]
- Updated dependencies [5f19ea5]
- Updated dependencies [892af4d]
- Updated dependencies [89aff56]
- Updated dependencies [41465fd]
- Updated dependencies [9754014]
- Updated dependencies [4bb73b0]
- Updated dependencies [2e44144]
  - @alran/provider@4.0.36
  - @alran/openai-compatible@3.0.85
  - @alran/provider-utils@5.0.75

## 3.0.87

### Patch Changes

- Updated dependencies [fa15312]
  - @alran/provider-utils@5.0.74
  - @alran/openai-compatible@3.0.84

## 3.0.86

### Patch Changes

- Updated dependencies [4ae6986]
- Updated dependencies [51ca5b7]
- Updated dependencies [dc6f1c3]
- Updated dependencies [5006d83]
- Updated dependencies [4ae6986]
  - @alran/openai-compatible@3.0.83
  - @alran/provider-utils@5.0.73

## 3.0.85

### Patch Changes

- 7716e18: Support promises and synchronous or asynchronous callbacks in provider API key and token settings. Resolve credentials per authenticated request while preserving existing authentication behavior and synchronous credential serialization.

  The experimental OpenAI Live `getServerWebSocketConfig()` method can now resolve asynchronously. Await its result before using the connection settings.

- Updated dependencies [7716e18]
- Updated dependencies [5c247e9]
- Updated dependencies [dcd2f8d]
  - @alran/openai-compatible@3.0.82
  - @alran/provider-utils@5.0.72
  - @alran/provider@4.0.35

## 3.0.84

### Patch Changes

- 61a315e: fix: map the top-level `reasoning` option consistently across providers

  Providers now resolve reasoning the same way:

  1. A provider-specific reasoning setting in `providerOptions` is sent unchanged. OpenAI no longer drops `providerOptions.openai.reasoningEffort` values that are not in its list for the model, and Fireworks no longer rewrites `providerOptions.fireworks.reasoningEffort`. Fireworks also sends top-level `reasoning` values directly instead of rounding them to `'high'` at most, except for model families known to reject `'none'` (GPT-OSS, GLM-5.3, Muse Spark) or `'minimal'` (Nemotron, Inkling).
  2. Otherwise, `reasoning` maps to the closest level the model supports, rounding down, and rounds up only when there is no lower level. For example, `'xhigh'` now maps to `'high'` instead of `'max'` on Anthropic and Bedrock models without `xhigh` effort, and `'medium'` maps to `'low'` instead of `'high'` on DeepSeek, Kimi K3, and Mistral GLM-5.3 models.
  3. `'none'` on a model that cannot disable reasoning maps to the model's lowest level with a compatibility warning, instead of being dropped or sending a request the API rejects. This affects GPT-6 models without `'none'`, xAI grok-4.5 and later, Groq GPT-OSS, Kimi K3, Perplexity, QuiverAI, Bedrock OpenAI `gpt-oss` models, and Gemini 2.5 Pro (minimum thinking budget). Gemini 3 and Anthropic and Bedrock `between_tools` mappings now emit the compatibility warning too.

  `mapReasoningToProviderEffort` now accepts any `reasoning` value, returns an optional `providerOptionsEffort` unchanged, and rounds levels that are missing from the effort map to the closest supported level. `mapReasoningToProviderBudget` maps `'none'` to the minimum reasoning budget, always returns a budget, and uses the default percentage for levels missing from `budgetPercentages`. `OpenAICompatibleChatConfig` adds an optional `mapReasoning` function for mapping the top-level `reasoning` option.

- Updated dependencies [61a315e]
  - @alran/provider-utils@5.0.71
  - @alran/openai-compatible@3.0.81

## 3.0.83

### Patch Changes

- Updated dependencies [57086ff]
- Updated dependencies [95348b3]
  - @alran/provider-utils@5.0.70
  - @alran/openai-compatible@3.0.80

## 3.0.82

### Patch Changes

- Updated dependencies [e64ed82]
- Updated dependencies [27a53b4]
  - @alran/provider-utils@5.0.69
  - @alran/openai-compatible@3.0.79

## 3.0.81

### Patch Changes

- e729d58: chore(docs): update `README.md` for consistent format and to avoid duplication
- Updated dependencies [5475347]
- Updated dependencies [e729d58]
  - @alran/provider@4.0.34
  - @alran/openai-compatible@3.0.78
  - @alran/provider-utils@5.0.68

## 3.0.80

### Patch Changes

- Updated dependencies [8202f5b]
- Updated dependencies [85d84a1]
  - @alran/provider-utils@5.0.67
  - @alran/provider@4.0.33
  - @alran/openai-compatible@3.0.77

## 3.0.79

### Patch Changes

- Updated dependencies [10026d1]
  - @alran/provider@4.0.32
  - @alran/openai-compatible@3.0.76
  - @alran/provider-utils@5.0.66

## 3.0.78

### Patch Changes

- Updated dependencies [b089ce8]
- Updated dependencies [39a776b]
- Updated dependencies [e619655]
  - @alran/provider-utils@5.0.65
  - @alran/openai-compatible@3.0.75

## 3.0.77

### Patch Changes

- Updated dependencies [0c2a9de]
- Updated dependencies [200c47f]
  - @alran/provider@4.0.31
  - @alran/provider-utils@5.0.64
  - @alran/openai-compatible@3.0.74

## 3.0.76

### Patch Changes

- Updated dependencies [869601f]
  - @alran/openai-compatible@3.0.73

## 3.0.75

### Patch Changes

- Updated dependencies [60cc252]
  - @alran/provider@4.0.30
  - @alran/openai-compatible@3.0.72
  - @alran/provider-utils@5.0.63

## 3.0.74

### Patch Changes

- Updated dependencies [0957554]
  - @alran/provider@4.0.29
  - @alran/provider-utils@5.0.62
  - @alran/openai-compatible@3.0.71

## 3.0.73

### Patch Changes

- Updated dependencies [130e871]
- Updated dependencies [d6ed4b9]
  - @alran/provider@4.0.28
  - @alran/openai-compatible@3.0.70
  - @alran/provider-utils@5.0.61

## 3.0.72

### Patch Changes

- Updated dependencies [2e89fa4]
  - @alran/provider-utils@5.0.60
  - @alran/openai-compatible@3.0.69

## 3.0.71

### Patch Changes

- Updated dependencies [9667bf2]
- Updated dependencies [e57803c]
- Updated dependencies [2c6996e]
- Updated dependencies [81663cc]
  - @alran/provider-utils@5.0.59
  - @alran/provider@4.0.27
  - @alran/openai-compatible@3.0.68

## 3.0.70

### Patch Changes

- Updated dependencies [5cf13d2]
- Updated dependencies [4dbc902]
  - @alran/openai-compatible@3.0.67
  - @alran/provider@4.0.26
  - @alran/provider-utils@5.0.58

## 3.0.69

### Patch Changes

- Updated dependencies [9184a35]
  - @alran/provider@4.0.25
  - @alran/provider-utils@5.0.57
  - @alran/openai-compatible@3.0.66

## 3.0.68

### Patch Changes

- Updated dependencies [d3bcad9]
  - @alran/provider@4.0.24
  - @alran/openai-compatible@3.0.65
  - @alran/provider-utils@5.0.56

## 3.0.67

### Patch Changes

- 268225c: feat(provider): add a portable `max` reasoning level with native provider mappings, compatibility coercions, and budget-based fallback support.

  Compatibility notes:

  - **TypeScript source compatibility:** Adding `max` widens `LanguageModelV4CallOptions['reasoning']` and the derived `ReasoningLevel` type. Third-party providers and consumers with exhaustive switches or `Record<ReasoningLevel, ...>` mappings must handle `max` before upgrading. Ordinary calls using existing reasoning levels remain accepted.
  - **Amazon Bedrock:** Existing Nova 2 calls using portable `reasoning: 'xhigh'` now send `maxReasoningEffort: 'high'` instead of the unsupported `'max'`, and return a compatibility warning. Anthropic and OpenAI Bedrock effort mappings retain their existing `xhigh` behavior. Partial Bedrock reasoning configurations continue to preserve explicit values and derive missing fields; explicit effort/budget overrides and disabled thinking no longer emit warnings for portable mappings that are not sent.
  - **Fireworks:** Existing portable `minimal` and `xhigh` calls keep their request mappings to `low` and `high`, respectively, and now return compatibility warnings in generation and streaming results. Portable `max` maps to `high` with the same warning behavior.

  **Release classification:** This remains a patch changeset under the repository's explicit release policy, which uses patch releases for both fixes and features. The TypeScript source-compatibility caveat for exhaustive consumers is disclosed above. Maintainers can override this classification with a `major` label if they decide to align the provider-spec addition with a future AI SDK major release.

- Updated dependencies [fc1e19e]
- Updated dependencies [5094ebd]
- Updated dependencies [268225c]
- Updated dependencies [0af2f7c]
  - @alran/provider-utils@5.0.55
  - @alran/provider@4.0.23
  - @alran/openai-compatible@3.0.64

## 3.0.66

### Patch Changes

- Updated dependencies [2959d35]
- Updated dependencies [59116e6]
  - @alran/provider@4.0.22
  - @alran/provider-utils@5.0.54
  - @alran/openai-compatible@3.0.63

## 3.0.65

### Patch Changes

- Updated dependencies [04be48f]
  - @alran/openai-compatible@3.0.62

## 3.0.64

### Patch Changes

- Updated dependencies [8c65988]
- Updated dependencies [527a163]
  - @alran/provider@4.0.21
  - @alran/provider-utils@5.0.53
  - @alran/openai-compatible@3.0.61

## 3.0.63

### Patch Changes

- ede5b89: chore: migrate package builds from tsup to tsdown
- Updated dependencies [ede5b89]
  - @alran/openai-compatible@3.0.60
  - @alran/provider@4.0.20
  - @alran/provider-utils@5.0.52

## 3.0.62

### Patch Changes

- c2511c1: fix: use standards-compliant User-Agent header
- Updated dependencies [c2511c1]
  - @alran/openai-compatible@3.0.59
  - @alran/provider-utils@5.0.51

## 3.0.61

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
  - @alran/provider-utils@5.0.50
  - @alran/openai-compatible@3.0.58
  - @alran/provider@4.0.19

## 3.0.60

### Patch Changes

- Updated dependencies [af9597b]
- Updated dependencies [bc49f78]
  - @alran/provider-utils@5.0.49
  - @alran/openai-compatible@3.0.57

## 3.0.59

### Patch Changes

- Updated dependencies [be877ff]
  - @alran/provider-utils@5.0.48
  - @alran/openai-compatible@3.0.56

## 3.0.58

### Patch Changes

- Updated dependencies [fe07867]
- Updated dependencies [a4b0940]
- Updated dependencies [771e74b]
  - @alran/provider-utils@5.0.47
  - @alran/openai-compatible@3.0.55

## 3.0.57

### Patch Changes

- Updated dependencies [ffb0e76]
  - @alran/provider@4.0.18
  - @alran/openai-compatible@3.0.54
  - @alran/provider-utils@5.0.46

## 3.0.56

### Patch Changes

- Updated dependencies [2973485]
- Updated dependencies [a4db5ea]
- Updated dependencies [2937ea2]
  - @alran/provider-utils@5.0.45
  - @alran/openai-compatible@3.0.53

## 3.0.55

### Patch Changes

- e4e761e: fix(black-forest-labs): enforce wall-clock image polling deadlines
- Updated dependencies [0455398]
  - @alran/provider-utils@5.0.44
  - @alran/openai-compatible@3.0.52

## 3.0.54

### Patch Changes

- Updated dependencies [215b25e]
- Updated dependencies [d4d96bf]
- Updated dependencies [a7dd893]
- Updated dependencies [3456e2c]
- Updated dependencies [c4e76de]
  - @alran/provider-utils@5.0.43
  - @alran/provider@4.0.17
  - @alran/openai-compatible@3.0.51

## 3.0.53

### Patch Changes

- 2cd80b3: Keep default Node.js downloads protected by DNS validation and connection pinning when frameworks or instrumentation wrap global fetch before or after the SDK loads.
- Updated dependencies [11b4c2d]
- Updated dependencies [91c2128]
- Updated dependencies [2cd80b3]
- Updated dependencies [d06bb2a]
- Updated dependencies [123d71f]
- Updated dependencies [2fa5e0e]
  - @alran/openai-compatible@3.0.50
  - @alran/provider-utils@5.0.42
  - @alran/provider@4.0.16

## 3.0.52

### Patch Changes

- Updated dependencies [5c0054d]
- Updated dependencies [39535af]
  - @alran/provider@4.0.15
  - @alran/openai-compatible@3.0.49
  - @alran/provider-utils@5.0.41

## 3.0.51

### Patch Changes

- Updated dependencies [5ec21a6]
- Updated dependencies [7469a3b]
- Updated dependencies [813bb36]
- Updated dependencies [c43e4b7]
  - @alran/provider@4.0.14
  - @alran/provider-utils@5.0.40
  - @alran/openai-compatible@3.0.48

## 3.0.50

### Patch Changes

- Updated dependencies [9942196]
  - @alran/provider@4.0.13
  - @alran/openai-compatible@3.0.47
  - @alran/provider-utils@5.0.39

## 3.0.49

### Patch Changes

- Updated dependencies [912fb01]
- Updated dependencies [ccb8952]
  - @alran/provider@4.0.12
  - @alran/openai-compatible@3.0.46
  - @alran/provider-utils@5.0.38

## 3.0.48

### Patch Changes

- Updated dependencies [a4ba394]
- Updated dependencies [45099da]
- Updated dependencies [9e1d1b2]
- Updated dependencies [a495511]
  - @alran/provider@4.0.11
  - @alran/provider-utils@5.0.37
  - @alran/openai-compatible@3.0.45

## 3.0.47

### Patch Changes

- Updated dependencies [e5a22f0]
  - @alran/openai-compatible@3.0.44

## 3.0.46

### Patch Changes

- Updated dependencies [6bcc0f8]
  - @alran/provider-utils@5.0.36
  - @alran/openai-compatible@3.0.43

## 3.0.45

### Patch Changes

- Updated dependencies [5190b67]
  - @alran/provider@4.0.10
  - @alran/provider-utils@5.0.35
  - @alran/openai-compatible@3.0.42

## 3.0.44

### Patch Changes

- Updated dependencies [23eb659]
- Updated dependencies [aa45741]
  - @alran/openai-compatible@3.0.41
  - @alran/provider@4.0.9
  - @alran/provider-utils@5.0.34

## 3.0.43

### Patch Changes

- Updated dependencies [90192f1]
  - @alran/provider-utils@5.0.33
  - @alran/openai-compatible@3.0.40

## 3.0.42

### Patch Changes

- Updated dependencies [3e125ba]
  - @alran/provider-utils@5.0.32
  - @alran/openai-compatible@3.0.39

## 3.0.41

### Patch Changes

- Updated dependencies [a9782e1]
- Updated dependencies [35841f5]
- Updated dependencies [d2f3353]
  - @alran/provider-utils@5.0.31
  - @alran/openai-compatible@3.0.38

## 3.0.40

### Patch Changes

- Updated dependencies [591d25b]
  - @alran/provider@4.0.8
  - @alran/openai-compatible@3.0.37
  - @alran/provider-utils@5.0.30

## 3.0.39

### Patch Changes

- Updated dependencies [ece5bdb]
  - @alran/openai-compatible@3.0.36

## 3.0.38

### Patch Changes

- Updated dependencies [b74971f]
- Updated dependencies [7dd9ec3]
  - @alran/provider-utils@5.0.29
  - @alran/openai-compatible@3.0.35

## 3.0.37

### Patch Changes

- Updated dependencies [99989ba]
  - @alran/openai-compatible@3.0.34

## 3.0.36

### Patch Changes

- Updated dependencies [d68139c]
  - @alran/openai-compatible@3.0.33

## 3.0.35

### Patch Changes

- Updated dependencies [e6087c9]
- Updated dependencies [2f77de8]
  - @alran/provider-utils@5.0.28
  - @alran/openai-compatible@3.0.32

## 3.0.34

### Patch Changes

- ba40fab: fix(fireworks): enable structured outputs so response_format json_schema is forwarded instead of degrading to json_object

## 3.0.33

### Patch Changes

- Updated dependencies [86892f3]
  - @alran/openai-compatible@3.0.31

## 3.0.32

### Patch Changes

- Updated dependencies [7fbfc6d]
  - @alran/provider-utils@5.0.27
  - @alran/openai-compatible@3.0.30

## 3.0.31

### Patch Changes

- Updated dependencies [401a4ba]
  - @alran/provider-utils@5.0.26
  - @alran/openai-compatible@3.0.29

## 3.0.30

### Patch Changes

- Updated dependencies [83e6510]
  - @alran/openai-compatible@3.0.28

## 3.0.29

### Patch Changes

- Updated dependencies [ad6a650]
- Updated dependencies [81cd026]
  - @alran/provider@4.0.7
  - @alran/provider-utils@5.0.25
  - @alran/openai-compatible@3.0.27

## 3.0.28

### Patch Changes

- Updated dependencies [1937bef]
  - @alran/provider-utils@5.0.24
  - @alran/openai-compatible@3.0.26

## 3.0.27

### Patch Changes

- Updated dependencies [3469d0c]
  - @alran/provider@4.0.6
  - @alran/openai-compatible@3.0.25
  - @alran/provider-utils@5.0.23

## 3.0.26

### Patch Changes

- Updated dependencies [2b60826]
  - @alran/provider-utils@5.0.22
  - @alran/openai-compatible@3.0.24

## 3.0.25

### Patch Changes

- Updated dependencies [1bec07d]
  - @alran/provider-utils@5.0.21
  - @alran/openai-compatible@3.0.23

## 3.0.24

### Patch Changes

- Updated dependencies [160ccdb]
  - @alran/provider-utils@5.0.20
  - @alran/openai-compatible@3.0.22

## 3.0.23

### Patch Changes

- Updated dependencies [79e133c]
  - @alran/provider@4.0.5
  - @alran/openai-compatible@3.0.21
  - @alran/provider-utils@5.0.19

## 3.0.22

### Patch Changes

- 550c127: Parse the object error envelope Fireworks actually returns (`{"error":{"object","type","code","message"}}`) instead of a bare string. The mismatched schema failed to parse, so error messages silently degraded to the HTTP reason phrase — `Bad Request` over HTTP/1.1, and an empty string over HTTP/2, which has no reason phrase. Fireworks' own message now reaches the caller, e.g. `Model not found, inaccessible, and/or not deployed` rather than `Not Found`.

## 3.0.21

### Patch Changes

- Updated dependencies [5fc7da5]
- Updated dependencies [93b2acd]
  - @alran/provider-utils@5.0.18
  - @alran/openai-compatible@3.0.20

## 3.0.20

### Patch Changes

- Updated dependencies [fa95504]
  - @alran/provider-utils@5.0.17
  - @alran/openai-compatible@3.0.19

## 3.0.19

### Patch Changes

- Updated dependencies [d8210b6]
- Updated dependencies [b192878]
  - @alran/provider-utils@5.0.16
  - @alran/openai-compatible@3.0.18

## 3.0.18

### Patch Changes

- Updated dependencies [1659cd5]
- Updated dependencies [6a5bdff]
  - @alran/provider-utils@5.0.15
  - @alran/openai-compatible@3.0.17

## 3.0.17

### Patch Changes

- Updated dependencies [0c464d9]
- Updated dependencies [c49380c]
  - @alran/provider-utils@5.0.14
  - @alran/openai-compatible@3.0.16

## 3.0.16

### Patch Changes

- Updated dependencies [1e2f324]
  - @alran/provider@4.0.4
  - @alran/openai-compatible@3.0.15
  - @alran/provider-utils@5.0.13

## 3.0.15

### Patch Changes

- Updated dependencies [02ffdcb]
- Updated dependencies [76cb673]
  - @alran/provider-utils@5.0.12
  - @alran/openai-compatible@3.0.14

## 3.0.14

### Patch Changes

- Updated dependencies [8b52503]
  - @alran/openai-compatible@3.0.13

## 3.0.13

### Patch Changes

- Updated dependencies [cd06458]
  - @alran/provider-utils@5.0.11
  - @alran/openai-compatible@3.0.12

## 3.0.12

### Patch Changes

- Updated dependencies [0b61267]
  - @alran/openai-compatible@3.0.11

## 3.0.11

### Patch Changes

- Updated dependencies [31c7be8]
  - @alran/provider-utils@5.0.10
  - @alran/openai-compatible@3.0.10

## 3.0.10

### Patch Changes

- 4be62c1: fix(provider-utils): validate provider-response URLs in `getFromApi`

  `getFromApi` now has a `validateUrl` flag. It is optional so existing callers keep compiling (omitting it behaves like `false`, i.e. no validation), but all AI SDK provider packages set it explicitly at every call site so each one makes a visible trust decision. When `true`, the URL is routed through `fetchWithValidatedRedirects` — the same guard used by `downloadBlob` — which rejects private/loopback/link-local targets, re-validates every redirect hop, strips proxy/metadata/cookie request headers, and drops all caller headers except the user-agent on cross-origin redirects (custom API-key headers must not follow a redirect off-origin any more than `Authorization` may); blocked URLs throw `DownloadError`. It is enabled at the image/video/audio download and polling call sites where the URL comes from a provider response body; URLs built from developer-configured endpoints pass `validateUrl: false` and are unaffected.

  A new optional `credentialedOrigin` withholds caller headers unless the URL is same-origin with it, so the API key is not sent to a response-supplied host on a different origin.

  A new optional `trustedOrigin` exempts URLs (and redirect hops) that are same-origin with the developer-configured provider endpoint from target validation, so self-hosted and localhost deployments whose response URLs point back at the configured host keep working; all other hops are still validated.

  Also closes range gaps in `validateDownloadUrl` (IPv4 `224.0.0.0/4` multicast and the TEST-NET documentation ranges `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`; IPv6 documentation ranges `2001:db8::/32` and `3fff::/20`), and follows only the fetch-spec redirect status codes (301/302/303/307/308) — a `Location` header on any other status is not followed. This guard performs string/literal checks only and does not resolve DNS; hostnames that resolve to private addresses and DNS rebinding remain out of scope and must be constrained at the network layer (or by injecting a Node `fetch` that pins the resolved IP at connect time) for server deployments handling untrusted URLs. See `contributing/secure-url-handling.md`.

- Updated dependencies [4be62c1]
- Updated dependencies [7805e4a]
- Updated dependencies [cd12954]
  - @alran/provider-utils@5.0.9
  - @alran/openai-compatible@3.0.9

## 3.0.9

### Patch Changes

- Updated dependencies [e193290]
  - @alran/provider-utils@5.0.8
  - @alran/openai-compatible@3.0.8

## 3.0.8

### Patch Changes

- f7bca8c: feat(fireworks): add `providerOptions` schema and type for Fireworks image model requests
- Updated dependencies [0f93c57]
  - @alran/provider@4.0.3
  - @alran/openai-compatible@3.0.7
  - @alran/provider-utils@5.0.7

## 3.0.7

### Patch Changes

- Updated dependencies [ac306ed]
  - @alran/provider-utils@5.0.6
  - @alran/openai-compatible@3.0.6

## 3.0.6

### Patch Changes

- 5c5c0f5: Add experimental streaming transcription support for transcription models, including OpenAI `gpt-realtime-whisper` and xAI WebSocket STT.
- Updated dependencies [5c5c0f5]
  - @alran/provider@4.0.2
  - @alran/provider-utils@5.0.5
  - @alran/openai-compatible@3.0.5

## 3.0.5

### Patch Changes

- Updated dependencies [c6f5e62]
  - @alran/provider-utils@5.0.4
  - @alran/openai-compatible@3.0.4

## 3.0.4

### Patch Changes

- Updated dependencies [8c616f0]
  - @alran/provider-utils@5.0.3
  - @alran/openai-compatible@3.0.3

## 3.0.3

### Patch Changes

- Updated dependencies [0274f34]
  - @alran/provider@4.0.1
  - @alran/openai-compatible@3.0.2
  - @alran/provider-utils@5.0.2

## 3.0.2

### Patch Changes

- e646e19: Add `serviceTier` provider option for Fireworks chat models.

## 3.0.1

### Patch Changes

- Updated dependencies [6a436e3]
  - @alran/provider-utils@5.0.1
  - @alran/openai-compatible@3.0.1

## 3.0.0

### Major Changes

- ef992f8: Remove CommonJS exports from all packages. All packages are now ESM-only (`"type": "module"`). Consumers using `require()` must switch to ESM `import` syntax.
- 8359612: Start v7 pre-release

### Patch Changes

- 38fc777: Add AI Gateway hint to provider READMEs
- 74d520f: feat: migrate providers to support new top-level `reasoning` parameter
- 38010a1: Enable `includeUsage` for Fireworks so streaming responses report token usage
- 7cf47d8: Add the `promptCacheKey` provider option for Fireworks prompt cache affinity
  and Kimi K2.6 model autocomplete, and remove the deprecated Kimi K2.5
  serverless model from autocomplete.
- 9f0e36c: trigger release for all packages after provenance setup
- 8f3e1da: chore(openai-compat): update v3 specs to v4
- aeda373: fix: only send provider credentials to same-origin response-supplied URLs

  Several provider clients followed a URL taken from the provider's API response (a polling/status URL or a final media URL such as `polling_url`, `urls.get`, `result_url`, `result.sample`, or `video.uri`) and reused the authenticated headers — or appended `?key=<API_KEY>` — on that request. Because the host of the response-supplied URL was never validated, the long-lived API key was sent to whatever host the response named (a CDN in the benign case, or an attacker-chosen host if the provider response was tampered with), allowing credential exfiltration.

  A new `isSameOrigin` helper is added to `@alran/provider-utils`, and the affected fetches in `@alran/black-forest-labs`, `@alran/fireworks`, `@alran/replicate`, `@alran/gladia`, `@alran/fal`, and `@alran/google` now attach credentials only when the followed URL is same-origin with the provider's configured API origin. Requests to a foreign origin are made without the credential.

- 7fc6bd6: Raise minimum supported Node.js version to 22. Supported versions: 22, 24, and 26.
- 0c4c275: trigger initial canary release
- 258c093: chore: ensure consistent import handling and avoid import duplicates or cycles
- b8396f0: trigger initial beta release
- 90e2d8a: chore: fix unused vars not being flagged by our lint tooling
- b3976a2: Add workflow serialization support to all provider models.

  **`@alran/provider-utils`:** New `serializeModel()` helper that extracts only serializable properties from a model instance, filtering out functions and objects containing functions. Third-party provider authors can use this to add workflow support to their own models.

  **All providers:** `headers` is now optional in provider config types. This is non-breaking — existing code that passes `headers` continues to work. Custom provider implementations that construct model configs manually can now omit `headers`, which is useful when models are deserialized from a workflow step boundary where auth is provided separately.

  All provider model classes now include `WORKFLOW_SERIALIZE` and `WORKFLOW_DESERIALIZE` static methods, enabling them to cross workflow step boundaries without serialization errors.

## 3.0.0-beta.60

### Patch Changes

- 7cf47d8: Add the `promptCacheKey` provider option for Fireworks prompt cache affinity
  and Kimi K2.6 model autocomplete, and remove the deprecated Kimi K2.5
  serverless model from autocomplete.

## 3.0.0-beta.59

### Patch Changes

- Updated dependencies [0416e3e]
  - @alran/provider@4.0.0-beta.20
  - @alran/openai-compatible@3.0.0-beta.58
  - @alran/provider-utils@5.0.0-beta.50

## 3.0.0-beta.58

### Patch Changes

- b8396f0: trigger initial beta release
- Updated dependencies [b8396f0]
  - @alran/openai-compatible@3.0.0-beta.57
  - @alran/provider-utils@5.0.0-beta.49
  - @alran/provider@4.0.0-beta.19

## 3.0.0-canary.57

### Patch Changes

- 38010a1: Enable `includeUsage` for Fireworks so streaming responses report token usage

## 3.0.0-canary.56

### Patch Changes

- aeda373: fix: only send provider credentials to same-origin response-supplied URLs

  Several provider clients followed a URL taken from the provider's API response (a polling/status URL or a final media URL such as `polling_url`, `urls.get`, `result_url`, `result.sample`, or `video.uri`) and reused the authenticated headers — or appended `?key=<API_KEY>` — on that request. Because the host of the response-supplied URL was never validated, the long-lived API key was sent to whatever host the response named (a CDN in the benign case, or an attacker-chosen host if the provider response was tampered with), allowing credential exfiltration.

  A new `isSameOrigin` helper is added to `@alran/provider-utils`, and the affected fetches in `@alran/black-forest-labs`, `@alran/fireworks`, `@alran/replicate`, `@alran/gladia`, `@alran/fal`, and `@alran/google` now attach credentials only when the followed URL is same-origin with the provider's configured API origin. Requests to a foreign origin are made without the credential.

- Updated dependencies [aeda373]
- Updated dependencies [375fdd7]
- Updated dependencies [b4507d5]
  - @alran/provider-utils@5.0.0-canary.48
  - @alran/openai-compatible@3.0.0-canary.56

## 3.0.0-canary.55

### Patch Changes

- Updated dependencies [bae5e2b]
  - @alran/provider-utils@5.0.0-canary.47
  - @alran/openai-compatible@3.0.0-canary.55

## 3.0.0-canary.54

### Patch Changes

- Updated dependencies [ce769dd]
  - @alran/provider@4.0.0-canary.18
  - @alran/openai-compatible@3.0.0-canary.54
  - @alran/provider-utils@5.0.0-canary.46

## 3.0.0-canary.53

### Patch Changes

- Updated dependencies [ee798eb]
- Updated dependencies [daf6637]
  - @alran/provider-utils@5.0.0-canary.45
  - @alran/openai-compatible@3.0.0-canary.53

## 3.0.0-canary.52

### Patch Changes

- Updated dependencies [6c93e36]
- Updated dependencies [f617ac2]
  - @alran/provider-utils@5.0.0-canary.44
  - @alran/openai-compatible@3.0.0-canary.52

## 3.0.0-canary.51

### Patch Changes

- Updated dependencies [9f1e1ba]
  - @alran/openai-compatible@3.0.0-canary.51

## 3.0.0-canary.50

### Patch Changes

- 7fc6bd6: Raise minimum supported Node.js version to 22. Supported versions: 22, 24, and 26.
- Updated dependencies [7fc6bd6]
  - @alran/openai-compatible@3.0.0-canary.50
  - @alran/provider-utils@5.0.0-canary.43
  - @alran/provider@4.0.0-canary.17

## 3.0.0-canary.49

### Patch Changes

- Updated dependencies [a6617c5]
  - @alran/provider-utils@5.0.0-canary.42
  - @alran/openai-compatible@3.0.0-canary.49

## 3.0.0-canary.48

### Patch Changes

- Updated dependencies [28dfa06]
- Updated dependencies [e93fa91]
  - @alran/provider-utils@5.0.0-canary.41
  - @alran/openai-compatible@3.0.0-canary.48

## 3.0.0-canary.47

### Patch Changes

- Updated dependencies [a7de9c9]
  - @alran/provider-utils@5.0.0-canary.40
  - @alran/openai-compatible@3.0.0-canary.47

## 3.0.0-canary.46

### Patch Changes

- Updated dependencies [105f95b]
  - @alran/provider-utils@5.0.0-canary.39
  - @alran/openai-compatible@3.0.0-canary.46

## 3.0.0-canary.45

### Patch Changes

- Updated dependencies [ca446f8]
  - @alran/provider-utils@5.0.0-canary.38
  - @alran/openai-compatible@3.0.0-canary.45

## 3.0.0-canary.44

### Patch Changes

- Updated dependencies [d848405]
  - @alran/provider-utils@5.0.0-canary.37
  - @alran/openai-compatible@3.0.0-canary.44

## 3.0.0-canary.43

### Patch Changes

- Updated dependencies [ca39020]
  - @alran/provider-utils@5.0.0-canary.36
  - @alran/openai-compatible@3.0.0-canary.43

## 3.0.0-canary.42

### Patch Changes

- Updated dependencies [f634bac]
  - @alran/provider-utils@5.0.0-canary.35
  - @alran/openai-compatible@3.0.0-canary.42

## 3.0.0-canary.41

### Patch Changes

- Updated dependencies [69254e0]
- Updated dependencies [3015fc3]
  - @alran/provider-utils@5.0.0-canary.34
  - @alran/openai-compatible@3.0.0-canary.41

## 3.0.0-canary.40

### Patch Changes

- Updated dependencies [2427d88]
  - @alran/provider-utils@5.0.0-canary.33
  - @alran/openai-compatible@3.0.0-canary.40

## 3.0.0-canary.39

### Patch Changes

- Updated dependencies [5463d0d]
  - @alran/provider-utils@5.0.0-canary.32
  - @alran/provider@4.0.0-canary.16
  - @alran/openai-compatible@3.0.0-canary.39

## 3.0.0-canary.38

### Patch Changes

- Updated dependencies [cd9c311]
  - @alran/openai-compatible@3.0.0-canary.38

## 3.0.0-canary.37

### Patch Changes

- 0c4c275: trigger initial canary release
- Updated dependencies [0c4c275]
  - @alran/openai-compatible@3.0.0-canary.37
  - @alran/provider-utils@5.0.0-canary.31
  - @alran/provider@4.0.0-canary.15

## 3.0.0-beta.36

### Patch Changes

- Updated dependencies [e59c955]
  - @alran/openai-compatible@3.0.0-beta.36

## 3.0.0-beta.35

### Patch Changes

- Updated dependencies [08d2129]
- Updated dependencies [04e9009]
  - @alran/provider-utils@5.0.0-beta.30
  - @alran/openai-compatible@3.0.0-beta.35

## 3.0.0-beta.34

### Patch Changes

- 258c093: chore: ensure consistent import handling and avoid import duplicates or cycles
- Updated dependencies [9bd6512]
- Updated dependencies [258c093]
- Updated dependencies [b6783da]
  - @alran/openai-compatible@3.0.0-beta.34
  - @alran/provider-utils@5.0.0-beta.29
  - @alran/provider@4.0.0-beta.14

## 3.0.0-beta.33

### Patch Changes

- 9f0e36c: trigger release for all packages after provenance setup
- Updated dependencies [9f0e36c]
  - @alran/openai-compatible@3.0.0-beta.33
  - @alran/provider@4.0.0-beta.13
  - @alran/provider-utils@5.0.0-beta.28

## 3.0.0-beta.32

### Patch Changes

- Updated dependencies [ab81968]
- Updated dependencies [785fe16]
- Updated dependencies [67df0a0]
- Updated dependencies [befb78c]
- Updated dependencies [0458559]
- Updated dependencies [58a2ad7]
- Updated dependencies [5852c0a]
- Updated dependencies [fc92055]
  - @alran/openai-compatible@3.0.0-beta.32
  - @alran/provider-utils@5.0.0-beta.27

## 3.0.0-beta.31

### Patch Changes

- Updated dependencies [2e98477]
- Updated dependencies [bfb756d]
  - @alran/provider-utils@5.0.0-beta.26
  - @alran/openai-compatible@3.0.0-beta.31

## 3.0.0-beta.30

### Patch Changes

- Updated dependencies [eea8d98]
  - @alran/provider-utils@5.0.0-beta.25
  - @alran/openai-compatible@3.0.0-beta.30

## 3.0.0-beta.29

### Patch Changes

- Updated dependencies [f807e45]
  - @alran/provider-utils@5.0.0-beta.24
  - @alran/openai-compatible@3.0.0-beta.29

## 3.0.0-beta.28

### Patch Changes

- Updated dependencies [350ea38]
  - @alran/provider-utils@5.0.0-beta.23
  - @alran/openai-compatible@3.0.0-beta.28

## 3.0.0-beta.27

### Patch Changes

- Updated dependencies [083947b]
  - @alran/provider-utils@5.0.0-beta.22
  - @alran/openai-compatible@3.0.0-beta.27

## 3.0.0-beta.26

### Patch Changes

- Updated dependencies [add1126]
  - @alran/provider-utils@5.0.0-beta.21
  - @alran/openai-compatible@3.0.0-beta.26

## 3.0.0-beta.25

### Patch Changes

- b3976a2: Add workflow serialization support to all provider models.

  **`@alran/provider-utils`:** New `serializeModel()` helper that extracts only serializable properties from a model instance, filtering out functions and objects containing functions. Third-party provider authors can use this to add workflow support to their own models.

  **All providers:** `headers` is now optional in provider config types. This is non-breaking — existing code that passes `headers` continues to work. Custom provider implementations that construct model configs manually can now omit `headers`, which is useful when models are deserialized from a workflow step boundary where auth is provided separately.

  All provider model classes now include `WORKFLOW_SERIALIZE` and `WORKFLOW_DESERIALIZE` static methods, enabling them to cross workflow step boundaries without serialization errors.

- Updated dependencies [b3976a2]
- Updated dependencies [ff5eba1]
  - @alran/provider-utils@5.0.0-beta.20
  - @alran/openai-compatible@3.0.0-beta.25
  - @alran/provider@4.0.0-beta.12

## 3.0.0-beta.24

### Major Changes

- ef992f8: Remove CommonJS exports from all packages. All packages are now ESM-only (`"type": "module"`). Consumers using `require()` must switch to ESM `import` syntax.

### Patch Changes

- Updated dependencies [ef992f8]
  - @alran/openai-compatible@3.0.0-beta.24
  - @alran/provider@4.0.0-beta.11
  - @alran/provider-utils@5.0.0-beta.19

## 3.0.0-beta.23

### Patch Changes

- 90e2d8a: chore: fix unused vars not being flagged by our lint tooling
- Updated dependencies [90e2d8a]
  - @alran/openai-compatible@3.0.0-beta.23
  - @alran/provider-utils@5.0.0-beta.18

## 3.0.0-beta.22

### Patch Changes

- Updated dependencies [3ae1786]
  - @alran/provider-utils@5.0.0-beta.17
  - @alran/openai-compatible@3.0.0-beta.22

## 3.0.0-beta.21

### Patch Changes

- Updated dependencies [176466a]
  - @alran/provider@4.0.0-beta.10
  - @alran/openai-compatible@3.0.0-beta.21
  - @alran/provider-utils@5.0.0-beta.16

## 3.0.0-beta.20

### Patch Changes

- Updated dependencies [e311194]
  - @alran/provider@4.0.0-beta.9
  - @alran/openai-compatible@3.0.0-beta.20
  - @alran/provider-utils@5.0.0-beta.15

## 3.0.0-beta.19

### Patch Changes

- Updated dependencies [34bd95d]
- Updated dependencies [008271d]
  - @alran/provider@4.0.0-beta.8
  - @alran/openai-compatible@3.0.0-beta.19
  - @alran/provider-utils@5.0.0-beta.14

## 3.0.0-beta.18

### Patch Changes

- Updated dependencies [b0c2869]
- Updated dependencies [7e26e81]
  - @alran/provider-utils@5.0.0-beta.13
  - @alran/openai-compatible@3.0.0-beta.18

## 3.0.0-beta.17

### Patch Changes

- Updated dependencies [816ff67]
  - @alran/openai-compatible@3.0.0-beta.17

## 3.0.0-beta.16

### Patch Changes

- Updated dependencies [46d1149]
  - @alran/provider-utils@5.0.0-beta.12
  - @alran/openai-compatible@3.0.0-beta.16

## 3.0.0-beta.15

### Patch Changes

- Updated dependencies [6fd51c0]
  - @alran/provider-utils@5.0.0-beta.11
  - @alran/provider@4.0.0-beta.7
  - @alran/openai-compatible@3.0.0-beta.15

## 3.0.0-beta.14

### Patch Changes

- Updated dependencies [c29a26f]
  - @alran/openai-compatible@3.0.0-beta.14
  - @alran/provider-utils@5.0.0-beta.10
  - @alran/provider@4.0.0-beta.6

## 3.0.0-beta.13

### Patch Changes

- 38fc777: Add AI Gateway hint to provider READMEs
- Updated dependencies [38fc777]
  - @alran/openai-compatible@3.0.0-beta.13

## 3.0.0-beta.12

### Patch Changes

- Updated dependencies [2e17091]
  - @alran/provider-utils@5.0.0-beta.9
  - @alran/openai-compatible@3.0.0-beta.12

## 3.0.0-beta.11

### Patch Changes

- Updated dependencies [986c6fd]
- Updated dependencies [493295c]
  - @alran/provider-utils@5.0.0-beta.8
  - @alran/openai-compatible@3.0.0-beta.11

## 3.0.0-beta.10

### Patch Changes

- Updated dependencies [1f509d4]
  - @alran/provider-utils@5.0.0-beta.7
  - @alran/provider@4.0.0-beta.5
  - @alran/openai-compatible@3.0.0-beta.10

## 3.0.0-beta.9

### Patch Changes

- 74d520f: feat: migrate providers to support new top-level `reasoning` parameter
- Updated dependencies [74d520f]
  - @alran/openai-compatible@3.0.0-beta.9

## 3.0.0-beta.8

### Patch Changes

- Updated dependencies [3887c70]
  - @alran/provider-utils@5.0.0-beta.6
  - @alran/provider@4.0.0-beta.4
  - @alran/openai-compatible@3.0.0-beta.8

## 3.0.0-beta.7

### Patch Changes

- Updated dependencies [776b617]
  - @alran/provider-utils@5.0.0-beta.5
  - @alran/provider@4.0.0-beta.3
  - @alran/openai-compatible@3.0.0-beta.7

## 3.0.0-beta.6

### Patch Changes

- Updated dependencies [61753c3]
  - @alran/provider-utils@5.0.0-beta.4
  - @alran/openai-compatible@3.0.0-beta.6

## 3.0.0-beta.5

### Patch Changes

- Updated dependencies [f7d4f01]
  - @alran/provider-utils@5.0.0-beta.3
  - @alran/provider@4.0.0-beta.2
  - @alran/openai-compatible@3.0.0-beta.5

## 3.0.0-beta.4

### Patch Changes

- Updated dependencies [5c2a5a2]
  - @alran/provider@4.0.0-beta.1
  - @alran/openai-compatible@3.0.0-beta.4
  - @alran/provider-utils@5.0.0-beta.2

## 3.0.0-beta.3

### Patch Changes

- 8f3e1da: chore(openai-compat): update v3 specs to v4
- Updated dependencies [8f3e1da]
  - @alran/openai-compatible@3.0.0-beta.3

## 3.0.0-beta.2

### Patch Changes

- Updated dependencies [45b3d76]
- Updated dependencies [f7295cb]
  - @alran/openai-compatible@3.0.0-beta.2

## 3.0.0-beta.1

### Patch Changes

- Updated dependencies [531251e]
  - @alran/provider-utils@5.0.0-beta.1
  - @alran/openai-compatible@3.0.0-beta.1

## 3.0.0-beta.0

### Major Changes

- 8359612: Start v7 pre-release

### Patch Changes

- Updated dependencies [8359612]
  - @alran/openai-compatible@3.0.0-beta.0
  - @alran/provider@4.0.0-beta.0
  - @alran/provider-utils@5.0.0-beta.0

## 2.0.40

### Patch Changes

- Updated dependencies [ad4cfc2]
  - @alran/provider-utils@4.0.19
  - @alran/openai-compatible@2.0.35

## 2.0.39

### Patch Changes

- Updated dependencies [824b295]
  - @alran/provider-utils@4.0.18
  - @alran/openai-compatible@2.0.34

## 2.0.38

### Patch Changes

- Updated dependencies [89caf28]
  - @alran/openai-compatible@2.0.33

## 2.0.37

### Patch Changes

- Updated dependencies [08336f1]
  - @alran/provider-utils@4.0.17
  - @alran/openai-compatible@2.0.32

## 2.0.36

### Patch Changes

- Updated dependencies [58bc42d]
  - @alran/provider-utils@4.0.16
  - @alran/openai-compatible@2.0.31

## 2.0.35

### Patch Changes

- f2bdddf: fix(provider/fireworks): add missing support for image generation with models that require async endpoint

## 2.0.34

### Patch Changes

- Updated dependencies [4024a3a]
  - @alran/provider-utils@4.0.15
  - @alran/openai-compatible@2.0.30

## 2.0.33

### Patch Changes

- 99fbed8: feat: normalize provider specific model options type names and ensure they are exported
- Updated dependencies [99fbed8]
  - @alran/openai-compatible@2.0.29

## 2.0.32

### Patch Changes

- Updated dependencies [7168375]
  - @alran/provider@3.0.8
  - @alran/openai-compatible@2.0.28
  - @alran/provider-utils@4.0.14

## 2.0.31

### Patch Changes

- Updated dependencies [9e490ad]
  - @alran/openai-compatible@2.0.27

## 2.0.30

### Patch Changes

- e152eef: feat(provider/fireworks): add thinking and reasoning options for kimi k2.5

## 2.0.29

### Patch Changes

- 4e3d75f: feat(provider/fireworks): add thinking and reasoning options for kimi k2.5

## 2.0.28

### Patch Changes

- Updated dependencies [53f6731]
  - @alran/provider@3.0.7
  - @alran/openai-compatible@2.0.26
  - @alran/provider-utils@4.0.13

## 2.0.27

### Patch Changes

- Updated dependencies [96936e5]
  - @alran/provider-utils@4.0.12
  - @alran/openai-compatible@2.0.25

## 2.0.26

### Patch Changes

- Updated dependencies [2810850]
  - @alran/provider-utils@4.0.11
  - @alran/provider@3.0.6
  - @alran/openai-compatible@2.0.24

## 2.0.25

### Patch Changes

- 1524271: chore: add skill information to README files
- Updated dependencies [1524271]
  - @alran/openai-compatible@2.0.23

## 2.0.24

### Patch Changes

- 3988c08: docs: fix incorrect and outdated provider docs

## 2.0.23

### Patch Changes

- Updated dependencies [9d056e6]
  - @alran/openai-compatible@2.0.22

## 2.0.22

### Patch Changes

- Updated dependencies [462ad00]
  - @alran/provider-utils@4.0.10
  - @alran/openai-compatible@2.0.21

## 2.0.21

### Patch Changes

- Updated dependencies [a1a0175]
  - @alran/openai-compatible@2.0.20

## 2.0.20

### Patch Changes

- Updated dependencies [6900916]
  - @alran/openai-compatible@2.0.19

## 2.0.19

### Patch Changes

- 4de5a1d: chore: excluded tests from src folder in npm package
- Updated dependencies [4de5a1d]
  - @alran/openai-compatible@2.0.18
  - @alran/provider@3.0.5
  - @alran/provider-utils@4.0.9

## 2.0.18

### Patch Changes

- 2b8369d: chore: add docs to package dist

## 2.0.17

### Patch Changes

- 8dc54db: chore: add src folders to package bundle
- Updated dependencies [8dc54db]
  - @alran/openai-compatible@2.0.17

## 2.0.16

### Patch Changes

- Updated dependencies [78555ad]
  - @alran/openai-compatible@2.0.16

## 2.0.15

### Patch Changes

- Updated dependencies [7116ef3]
  - @alran/openai-compatible@2.0.15

## 2.0.14

### Patch Changes

- Updated dependencies [1612a57]
  - @alran/openai-compatible@2.0.14

## 2.0.13

### Patch Changes

- Updated dependencies [5c090e7]
  - @alran/provider@3.0.4
  - @alran/openai-compatible@2.0.13
  - @alran/provider-utils@4.0.8

## 2.0.12

### Patch Changes

- Updated dependencies [78a133a]
  - @alran/openai-compatible@2.0.12

## 2.0.11

### Patch Changes

- Updated dependencies [46f46e4]
  - @alran/provider-utils@4.0.7
  - @alran/openai-compatible@2.0.11

## 2.0.10

### Patch Changes

- Updated dependencies [1b11dcb]
  - @alran/provider-utils@4.0.6
  - @alran/provider@3.0.3
  - @alran/openai-compatible@2.0.10

## 2.0.9

### Patch Changes

- Updated dependencies [bc02a3c]
  - @alran/openai-compatible@2.0.9

## 2.0.8

### Patch Changes

- Updated dependencies [78fcb18]
  - @alran/openai-compatible@2.0.8

## 2.0.7

### Patch Changes

- Updated dependencies [cd7bb0e]
  - @alran/openai-compatible@2.0.7

## 2.0.6

### Patch Changes

- Updated dependencies [34d1c8a]
  - @alran/provider-utils@4.0.5
  - @alran/openai-compatible@2.0.6

## 2.0.5

### Patch Changes

- Updated dependencies [d54c380]
  - @alran/openai-compatible@2.0.5

## 2.0.4

### Patch Changes

- Updated dependencies [d937c8f]
  - @alran/provider@3.0.2
  - @alran/openai-compatible@2.0.4
  - @alran/provider-utils@4.0.4

## 2.0.3

### Patch Changes

- Updated dependencies [0b429d4]
  - @alran/provider-utils@4.0.3
  - @alran/openai-compatible@2.0.3

## 2.0.2

### Patch Changes

- 863d34f: fix: trigger release to update `@latest`
- Updated dependencies [863d34f]
  - @alran/openai-compatible@2.0.2
  - @alran/provider@3.0.1
  - @alran/provider-utils@4.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [29264a3]
  - @alran/provider-utils@4.0.1
  - @alran/openai-compatible@2.0.1

## 2.0.0

### Major Changes

- dee8b05: ai SDK 6 beta

### Minor Changes

- 78928cb: release: start 5.1 beta

### Patch Changes

- 0c3b58b: fix(provider): add specificationVersion to ProviderV3
- 8d9e8ad: chore(provider): remove generics from EmbeddingModelV3

  Before

  ```ts
  model.textEmbeddingModel("my-model-id");
  ```

  After

  ```ts
  model.embeddingModel("my-model-id");
  ```

- 95f65c2: chore: use import \* from zod/v4
- 0c4822d: feat: `EmbeddingModelV3`
- ed329cb: feat: `Provider-V3`
- 1cad0ab: feat: add provider version to user-agent header
- 8dac895: feat: `LanguageModelV3`
- 457318b: chore(provider,ai): switch to SharedV3Warning and unified warnings
- 9061dc0: feat: image editing
- 366f50b: chore(provider): add deprecated textEmbeddingModel and textEmbedding aliases
- 4616b86: chore: update zod peer depenedency version
- 522f6b8: feat: `ImageModelV3`
- 10c1322: fix: moved dependency `@alran/test-server` to devDependencies
- Updated dependencies
  - @alran/openai-compatible@2.0.0
  - @alran/provider@3.0.0
  - @alran/provider-utils@4.0.0

## 2.0.0-beta.60

### Patch Changes

- Updated dependencies [475189e]
  - @alran/provider@3.0.0-beta.32
  - @alran/openai-compatible@2.0.0-beta.60
  - @alran/provider-utils@4.0.0-beta.59

## 2.0.0-beta.59

### Patch Changes

- Updated dependencies [2625a04]
  - @alran/openai-compatible@2.0.0-beta.59
  - @alran/provider@3.0.0-beta.31
  - @alran/provider-utils@4.0.0-beta.58

## 2.0.0-beta.58

### Patch Changes

- Updated dependencies [cbf52cd]
  - @alran/openai-compatible@2.0.0-beta.58
  - @alran/provider@3.0.0-beta.30
  - @alran/provider-utils@4.0.0-beta.57

## 2.0.0-beta.57

### Patch Changes

- Updated dependencies [9549c9e]
  - @alran/provider@3.0.0-beta.29
  - @alran/openai-compatible@2.0.0-beta.57
  - @alran/provider-utils@4.0.0-beta.56

## 2.0.0-beta.56

### Patch Changes

- Updated dependencies [50b70d6]
  - @alran/provider-utils@4.0.0-beta.55
  - @alran/openai-compatible@2.0.0-beta.56

## 2.0.0-beta.55

### Patch Changes

- 9061dc0: feat: image editing
- Updated dependencies [9061dc0]
  - @alran/openai-compatible@2.0.0-beta.55
  - @alran/provider-utils@4.0.0-beta.54
  - @alran/provider@3.0.0-beta.28

## 2.0.0-beta.54

### Patch Changes

- 366f50b: chore(provider): add deprecated textEmbeddingModel and textEmbedding aliases
- Updated dependencies [366f50b]
  - @alran/openai-compatible@2.0.0-beta.54
  - @alran/provider@3.0.0-beta.27
  - @alran/provider-utils@4.0.0-beta.53

## 2.0.0-beta.53

### Patch Changes

- Updated dependencies [763d04a]
  - @alran/provider-utils@4.0.0-beta.52
  - @alran/openai-compatible@2.0.0-beta.53

## 2.0.0-beta.52

### Patch Changes

- Updated dependencies [c1efac4]
  - @alran/provider-utils@4.0.0-beta.51
  - @alran/openai-compatible@2.0.0-beta.52

## 2.0.0-beta.51

### Patch Changes

- Updated dependencies [32223c8]
  - @alran/provider-utils@4.0.0-beta.50
  - @alran/openai-compatible@2.0.0-beta.51

## 2.0.0-beta.50

### Patch Changes

- Updated dependencies [83e5744]
  - @alran/provider-utils@4.0.0-beta.49
  - @alran/openai-compatible@2.0.0-beta.50

## 2.0.0-beta.49

### Patch Changes

- Updated dependencies [960ec8f]
  - @alran/provider-utils@4.0.0-beta.48
  - @alran/openai-compatible@2.0.0-beta.49

## 2.0.0-beta.48

### Patch Changes

- Updated dependencies [e9e157f]
  - @alran/provider-utils@4.0.0-beta.47
  - @alran/openai-compatible@2.0.0-beta.48

## 2.0.0-beta.47

### Patch Changes

- Updated dependencies [81e29ab]
  - @alran/provider-utils@4.0.0-beta.46
  - @alran/openai-compatible@2.0.0-beta.47

## 2.0.0-beta.46

### Patch Changes

- Updated dependencies [3bd2689]
  - @alran/openai-compatible@2.0.0-beta.46
  - @alran/provider@3.0.0-beta.26
  - @alran/provider-utils@4.0.0-beta.45

## 2.0.0-beta.45

### Patch Changes

- Updated dependencies [53f3368]
  - @alran/provider@3.0.0-beta.25
  - @alran/openai-compatible@2.0.0-beta.45
  - @alran/provider-utils@4.0.0-beta.44

## 2.0.0-beta.44

### Patch Changes

- Updated dependencies [dce03c4]
  - @alran/provider-utils@4.0.0-beta.43
  - @alran/provider@3.0.0-beta.24
  - @alran/openai-compatible@2.0.0-beta.44

## 2.0.0-beta.43

### Patch Changes

- Updated dependencies [3ed5519]
  - @alran/provider-utils@4.0.0-beta.42
  - @alran/openai-compatible@2.0.0-beta.43

## 2.0.0-beta.42

### Patch Changes

- Updated dependencies [1bd7d32]
  - @alran/openai-compatible@2.0.0-beta.42
  - @alran/provider-utils@4.0.0-beta.41
  - @alran/provider@3.0.0-beta.23

## 2.0.0-beta.41

### Patch Changes

- Updated dependencies [544d4e8]
  - @alran/openai-compatible@2.0.0-beta.41
  - @alran/provider-utils@4.0.0-beta.40
  - @alran/provider@3.0.0-beta.22

## 2.0.0-beta.40

### Patch Changes

- Updated dependencies [954c356]
  - @alran/provider-utils@4.0.0-beta.39
  - @alran/provider@3.0.0-beta.21
  - @alran/openai-compatible@2.0.0-beta.40

## 2.0.0-beta.39

### Patch Changes

- Updated dependencies [03849b0]
  - @alran/provider-utils@4.0.0-beta.38
  - @alran/openai-compatible@2.0.0-beta.39

## 2.0.0-beta.38

### Patch Changes

- 457318b: chore(provider,ai): switch to SharedV3Warning and unified warnings
- Updated dependencies [457318b]
  - @alran/openai-compatible@2.0.0-beta.38
  - @alran/provider@3.0.0-beta.20
  - @alran/provider-utils@4.0.0-beta.37

## 2.0.0-beta.37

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
  - @alran/openai-compatible@2.0.0-beta.37
  - @alran/provider@3.0.0-beta.19
  - @alran/provider-utils@4.0.0-beta.36

## 2.0.0-beta.36

### Patch Changes

- Updated dependencies [10d819b]
  - @alran/provider@3.0.0-beta.18
  - @alran/openai-compatible@2.0.0-beta.36
  - @alran/provider-utils@4.0.0-beta.35

## 2.0.0-beta.35

### Patch Changes

- Updated dependencies [db913bd]
  - @alran/provider@3.0.0-beta.17
  - @alran/openai-compatible@2.0.0-beta.35
  - @alran/provider-utils@4.0.0-beta.34

## 2.0.0-beta.34

### Patch Changes

- Updated dependencies [b681d7d]
  - @alran/provider@3.0.0-beta.16
  - @alran/openai-compatible@2.0.0-beta.34
  - @alran/provider-utils@4.0.0-beta.33

## 2.0.0-beta.33

### Patch Changes

- Updated dependencies [32d8dbb]
  - @alran/provider-utils@4.0.0-beta.32
  - @alran/openai-compatible@2.0.0-beta.33

## 2.0.0-beta.32

### Patch Changes

- Updated dependencies [bb36798]
  - @alran/provider@3.0.0-beta.15
  - @alran/openai-compatible@2.0.0-beta.32
  - @alran/provider-utils@4.0.0-beta.31

## 2.0.0-beta.31

### Patch Changes

- Updated dependencies [4f16c37]
  - @alran/provider-utils@4.0.0-beta.30
  - @alran/openai-compatible@2.0.0-beta.31

## 2.0.0-beta.30

### Patch Changes

- Updated dependencies [af3780b]
  - @alran/provider@3.0.0-beta.14
  - @alran/openai-compatible@2.0.0-beta.30
  - @alran/provider-utils@4.0.0-beta.29

## 2.0.0-beta.29

### Patch Changes

- Updated dependencies [016b111]
  - @alran/provider-utils@4.0.0-beta.28
  - @alran/openai-compatible@2.0.0-beta.29

## 2.0.0-beta.28

### Patch Changes

- Updated dependencies [37c58a0]
  - @alran/provider@3.0.0-beta.13
  - @alran/openai-compatible@2.0.0-beta.28
  - @alran/provider-utils@4.0.0-beta.27

## 2.0.0-beta.27

### Patch Changes

- Updated dependencies [d1bdadb]
  - @alran/provider@3.0.0-beta.12
  - @alran/openai-compatible@2.0.0-beta.27
  - @alran/provider-utils@4.0.0-beta.26

## 2.0.0-beta.26

### Patch Changes

- Updated dependencies [4c44a5b]
  - @alran/provider@3.0.0-beta.11
  - @alran/openai-compatible@2.0.0-beta.26
  - @alran/provider-utils@4.0.0-beta.25

## 2.0.0-beta.25

### Patch Changes

- 0c3b58b: fix(provider): add specificationVersion to ProviderV3
- Updated dependencies [0c3b58b]
  - @alran/openai-compatible@2.0.0-beta.25
  - @alran/provider@3.0.0-beta.10
  - @alran/provider-utils@4.0.0-beta.24

## 2.0.0-beta.24

### Patch Changes

- Updated dependencies [a755db5]
  - @alran/provider@3.0.0-beta.9
  - @alran/openai-compatible@2.0.0-beta.24
  - @alran/provider-utils@4.0.0-beta.23

## 2.0.0-beta.23

### Patch Changes

- Updated dependencies [58920e0]
  - @alran/provider-utils@4.0.0-beta.22
  - @alran/openai-compatible@2.0.0-beta.23

## 2.0.0-beta.22

### Patch Changes

- Updated dependencies [293a6b7]
  - @alran/provider-utils@4.0.0-beta.21
  - @alran/openai-compatible@2.0.0-beta.22

## 2.0.0-beta.21

### Patch Changes

- Updated dependencies [fca786b]
  - @alran/provider-utils@4.0.0-beta.20
  - @alran/openai-compatible@2.0.0-beta.21

## 2.0.0-beta.20

### Patch Changes

- Updated dependencies [3794514]
  - @alran/provider-utils@4.0.0-beta.19
  - @alran/provider@3.0.0-beta.8
  - @alran/openai-compatible@2.0.0-beta.20

## 2.0.0-beta.19

### Patch Changes

- Updated dependencies [81d4308]
  - @alran/provider@3.0.0-beta.7
  - @alran/openai-compatible@2.0.0-beta.19
  - @alran/provider-utils@4.0.0-beta.18

## 2.0.0-beta.18

### Patch Changes

- Updated dependencies [703459a]
  - @alran/provider-utils@4.0.0-beta.17
  - @alran/openai-compatible@2.0.0-beta.18

## 2.0.0-beta.17

### Patch Changes

- Updated dependencies [b689220]
  - @alran/openai-compatible@2.0.0-beta.17

## 2.0.0-beta.16

### Patch Changes

- Updated dependencies [6306603]
  - @alran/provider-utils@4.0.0-beta.16
  - @alran/openai-compatible@2.0.0-beta.16

## 2.0.0-beta.15

### Patch Changes

- Updated dependencies [f0b2157]
  - @alran/provider-utils@4.0.0-beta.15
  - @alran/openai-compatible@2.0.0-beta.15

## 2.0.0-beta.14

### Patch Changes

- Updated dependencies [3b1d015]
  - @alran/provider-utils@4.0.0-beta.14
  - @alran/openai-compatible@2.0.0-beta.14

## 2.0.0-beta.13

### Patch Changes

- Updated dependencies [d116b4b]
  - @alran/provider-utils@4.0.0-beta.13
  - @alran/openai-compatible@2.0.0-beta.13

## 2.0.0-beta.12

### Patch Changes

- Updated dependencies [7e32fea]
  - @alran/provider-utils@4.0.0-beta.12
  - @alran/openai-compatible@2.0.0-beta.12

## 2.0.0-beta.11

### Patch Changes

- 95f65c2: chore: use import \* from zod/v4
- Updated dependencies
  - @alran/openai-compatible@2.0.0-beta.11
  - @alran/provider-utils@4.0.0-beta.11

## 2.0.0-beta.10

### Major Changes

- dee8b05: ai SDK 6 beta

### Patch Changes

- Updated dependencies [dee8b05]
  - @alran/openai-compatible@2.0.0-beta.10
  - @alran/provider@3.0.0-beta.6
  - @alran/provider-utils@4.0.0-beta.10

## 1.1.0-beta.9

### Patch Changes

- Updated dependencies [521c537]
  - @alran/provider-utils@3.1.0-beta.9
  - @alran/openai-compatible@1.1.0-beta.9

## 1.1.0-beta.8

### Patch Changes

- Updated dependencies [e06565c]
  - @alran/provider-utils@3.1.0-beta.8
  - @alran/openai-compatible@1.1.0-beta.8

## 1.1.0-beta.7

### Patch Changes

- Updated dependencies
  - @alran/provider@2.1.0-beta.5
  - @alran/openai-compatible@1.1.0-beta.7
  - @alran/provider-utils@3.1.0-beta.7

## 1.1.0-beta.6

### Patch Changes

- Updated dependencies
  - @alran/openai-compatible@1.1.0-beta.6
  - @alran/provider-utils@3.1.0-beta.6
  - @alran/provider@2.1.0-beta.4

## 1.1.0-beta.5

### Patch Changes

- 8dac895: feat: `LanguageModelV3`
- 10c1322: fix: moved dependency `@alran/test-server` to devDependencies
- Updated dependencies
  - @alran/openai-compatible@1.1.0-beta.5
  - @alran/provider-utils@3.1.0-beta.5
  - @alran/provider@2.1.0-beta.3

## 1.1.0-beta.4

### Patch Changes

- 4616b86: chore: update zod peer depenedency version
- Updated dependencies [4616b86]
  - @alran/openai-compatible@1.1.0-beta.4
  - @alran/provider-utils@3.1.0-beta.4

## 1.1.0-beta.3

### Patch Changes

- ed329cb: feat: `Provider-V3`
- 522f6b8: feat: `ImageModelV3`
- Updated dependencies
  - @alran/openai-compatible@1.1.0-beta.3
  - @alran/provider@2.1.0-beta.2
  - @alran/provider-utils@3.1.0-beta.3

## 1.1.0-beta.2

### Patch Changes

- 0c4822d: feat: `EmbeddingModelV3`
- 1cad0ab: feat: add provider version to user-agent header
- Updated dependencies [0c4822d]
  - @alran/openai-compatible@1.1.0-beta.2
  - @alran/provider@2.1.0-beta.1
  - @alran/provider-utils@3.1.0-beta.2

## 1.1.0-beta.1

### Patch Changes

- Updated dependencies
  - @alran/test-server@1.0.0-beta.0
  - @alran/provider-utils@3.1.0-beta.1
  - @alran/openai-compatible@1.1.0-beta.1

## 1.1.0-beta.0

### Minor Changes

- 78928cb: release: start 5.1 beta

### Patch Changes

- Updated dependencies [78928cb]
  - @alran/openai-compatible@1.1.0-beta.0
  - @alran/provider@2.1.0-beta.0
  - @alran/provider-utils@3.1.0-beta.0

## 1.0.18

### Patch Changes

- Updated dependencies [28363da]
  - @alran/openai-compatible@1.0.18

## 1.0.17

### Patch Changes

- Updated dependencies [3aed04c]
  - @alran/openai-compatible@1.0.17

## 1.0.16

### Patch Changes

- Updated dependencies [0294b58]
  - @alran/provider-utils@3.0.9
  - @alran/openai-compatible@1.0.16

## 1.0.15

### Patch Changes

- Updated dependencies [99964ed]
  - @alran/provider-utils@3.0.8
  - @alran/openai-compatible@1.0.15

## 1.0.14

### Patch Changes

- Updated dependencies [818f021]
  - @alran/openai-compatible@1.0.14

## 1.0.13

### Patch Changes

- Updated dependencies [886e7cd]
  - @alran/provider-utils@3.0.7
  - @alran/openai-compatible@1.0.13

## 1.0.12

### Patch Changes

- Updated dependencies [1b5a3d3]
  - @alran/provider-utils@3.0.6
  - @alran/openai-compatible@1.0.12

## 1.0.11

### Patch Changes

- Updated dependencies [0857788]
  - @alran/provider-utils@3.0.5
  - @alran/openai-compatible@1.0.11

## 1.0.10

### Patch Changes

- Updated dependencies [7ca3aee]
  - @alran/openai-compatible@1.0.10

## 1.0.9

### Patch Changes

- Updated dependencies [68751f9]
  - @alran/provider-utils@3.0.4
  - @alran/openai-compatible@1.0.9

## 1.0.8

### Patch Changes

- Updated dependencies [515c891]
  - @alran/openai-compatible@1.0.8

## 1.0.7

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.3
  - @alran/openai-compatible@1.0.7

## 1.0.6

### Patch Changes

- Updated dependencies [38ac190]
  - @alran/provider-utils@3.0.2
  - @alran/openai-compatible@1.0.6

## 1.0.5

### Patch Changes

- Updated dependencies
  - @alran/openai-compatible@1.0.5

## 1.0.4

### Patch Changes

- Updated dependencies
  - @alran/openai-compatible@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies [a0934f8]
  - @alran/openai-compatible@1.0.3

## 1.0.2

### Patch Changes

- Updated dependencies
  - @alran/openai-compatible@1.0.2
  - @alran/provider-utils@3.0.1

## 1.0.1

### Patch Changes

- Updated dependencies [0e8ed8e]
  - @alran/openai-compatible@1.0.1

## 1.0.0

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

- fa49207: feat(providers/openai-compatible): convert to providerOptions
- e2aceaf: feat: add raw chunk support
- eb173f1: chore (providers): remove model shorthand deprecation warnings
- 26735b5: chore(embedding-model): add v2 interface
- d9209ca: fix (image-model): `specificationVersion: v1` -> `v2`
- 9301f86: refactor (image-model): rename `ImageModelV1` to `ImageModelV2`
- d1a034f: feature: using Zod 4 for internal stuff
- 205077b: fix: improve Zod compatibility
- Updated dependencies
  - @alran/provider-utils@3.0.0
  - @alran/provider@2.0.0
  - @alran/openai-compatible@1.0.0

## 1.0.0-beta.13

### Patch Changes

- Updated dependencies [88a8ee5]
  - @alran/provider-utils@3.0.0-beta.10
  - @alran/openai-compatible@1.0.0-beta.13

## 1.0.0-beta.12

### Patch Changes

- Updated dependencies [27deb4d]
  - @alran/provider@2.0.0-beta.2
  - @alran/openai-compatible@1.0.0-beta.12
  - @alran/provider-utils@3.0.0-beta.9

## 1.0.0-beta.11

### Patch Changes

- eb173f1: chore (providers): remove model shorthand deprecation warnings
- Updated dependencies [dd5fd43]
  - @alran/provider-utils@3.0.0-beta.8
  - @alran/openai-compatible@1.0.0-beta.11

## 1.0.0-beta.10

### Patch Changes

- Updated dependencies [e7fcc86]
  - @alran/provider-utils@3.0.0-beta.7
  - @alran/openai-compatible@1.0.0-beta.10

## 1.0.0-beta.9

### Patch Changes

- Updated dependencies
  - @alran/openai-compatible@1.0.0-beta.9
  - @alran/provider-utils@3.0.0-beta.6

## 1.0.0-beta.8

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-beta.5
  - @alran/openai-compatible@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- 205077b: fix: improve Zod compatibility
- Updated dependencies [205077b]
  - @alran/openai-compatible@1.0.0-beta.7
  - @alran/provider-utils@3.0.0-beta.4

## 1.0.0-beta.6

### Patch Changes

- Updated dependencies [281bb1c]
  - @alran/openai-compatible@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- Updated dependencies [05d2819]
  - @alran/provider-utils@3.0.0-beta.3
  - @alran/openai-compatible@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Updated dependencies [1b101e1]
  - @alran/openai-compatible@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Updated dependencies [7b069ed]
  - @alran/openai-compatible@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- d1a034f: feature: using Zod 4 for internal stuff
- Updated dependencies
  - @alran/provider-utils@3.0.0-beta.2
  - @alran/openai-compatible@1.0.0-beta.2

## 1.0.0-beta.1

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-beta.1
  - @alran/provider-utils@3.0.0-beta.1
  - @alran/openai-compatible@1.0.0-beta.1

## 1.0.0-alpha.15

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-alpha.15
  - @alran/provider-utils@3.0.0-alpha.15
  - @alran/openai-compatible@1.0.0-alpha.15

## 1.0.0-alpha.14

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-alpha.14
  - @alran/openai-compatible@1.0.0-alpha.14
  - @alran/provider-utils@3.0.0-alpha.14

## 1.0.0-alpha.13

### Patch Changes

- Updated dependencies [68ecf2f]
  - @alran/provider@2.0.0-alpha.13
  - @alran/openai-compatible@1.0.0-alpha.13
  - @alran/provider-utils@3.0.0-alpha.13

## 1.0.0-alpha.12

### Patch Changes

- e2aceaf: feat: add raw chunk support
- Updated dependencies [e2aceaf]
  - @alran/openai-compatible@1.0.0-alpha.12
  - @alran/provider@2.0.0-alpha.12
  - @alran/provider-utils@3.0.0-alpha.12

## 1.0.0-alpha.11

### Patch Changes

- Updated dependencies [c1e6647]
  - @alran/provider@2.0.0-alpha.11
  - @alran/openai-compatible@1.0.0-alpha.11
  - @alran/provider-utils@3.0.0-alpha.11

## 1.0.0-alpha.10

### Patch Changes

- Updated dependencies [c4df419]
  - @alran/provider@2.0.0-alpha.10
  - @alran/openai-compatible@1.0.0-alpha.10
  - @alran/provider-utils@3.0.0-alpha.10

## 1.0.0-alpha.9

### Patch Changes

- Updated dependencies [811dff3]
  - @alran/provider@2.0.0-alpha.9
  - @alran/openai-compatible@1.0.0-alpha.9
  - @alran/provider-utils@3.0.0-alpha.9

## 1.0.0-alpha.8

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-alpha.8
  - @alran/provider@2.0.0-alpha.8
  - @alran/openai-compatible@1.0.0-alpha.8

## 1.0.0-alpha.7

### Patch Changes

- Updated dependencies [5c56081]
  - @alran/provider@2.0.0-alpha.7
  - @alran/openai-compatible@1.0.0-alpha.7
  - @alran/provider-utils@3.0.0-alpha.7

## 1.0.0-alpha.6

### Patch Changes

- Updated dependencies [0d2c085]
  - @alran/provider@2.0.0-alpha.6
  - @alran/openai-compatible@1.0.0-alpha.6
  - @alran/provider-utils@3.0.0-alpha.6

## 1.0.0-alpha.4

### Patch Changes

- Updated dependencies [dc714f3]
  - @alran/provider@2.0.0-alpha.4
  - @alran/openai-compatible@1.0.0-alpha.4
  - @alran/provider-utils@3.0.0-alpha.4

## 1.0.0-alpha.3

### Patch Changes

- Updated dependencies [6b98118]
  - @alran/provider@2.0.0-alpha.3
  - @alran/openai-compatible@1.0.0-alpha.3
  - @alran/provider-utils@3.0.0-alpha.3

## 1.0.0-alpha.2

### Patch Changes

- Updated dependencies [26535e0]
  - @alran/provider@2.0.0-alpha.2
  - @alran/openai-compatible@1.0.0-alpha.2
  - @alran/provider-utils@3.0.0-alpha.2

## 1.0.0-alpha.1

### Patch Changes

- Updated dependencies [3f2f00c]
  - @alran/provider@2.0.0-alpha.1
  - @alran/openai-compatible@1.0.0-alpha.1
  - @alran/provider-utils@3.0.0-alpha.1

## 1.0.0-canary.19

### Patch Changes

- Updated dependencies [faf8446]
  - @alran/provider-utils@3.0.0-canary.19
  - @alran/openai-compatible@1.0.0-canary.19

## 1.0.0-canary.18

### Patch Changes

- Updated dependencies [40acf9b]
  - @alran/provider-utils@3.0.0-canary.18
  - @alran/openai-compatible@1.0.0-canary.18

## 1.0.0-canary.17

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
  - @alran/openai-compatible@1.0.0-canary.17
  - @alran/provider-utils@3.0.0-canary.17

## 1.0.0-canary.16

### Patch Changes

- Updated dependencies [87b828f]
  - @alran/provider-utils@3.0.0-canary.16
  - @alran/openai-compatible@1.0.0-canary.16

## 1.0.0-canary.15

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.15
  - @alran/provider@2.0.0-canary.14
  - @alran/openai-compatible@1.0.0-canary.15

## 1.0.0-canary.14

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.14
  - @alran/provider@2.0.0-canary.13
  - @alran/openai-compatible@1.0.0-canary.14

## 1.0.0-canary.13

### Patch Changes

- d9209ca: fix (image-model): `specificationVersion: v1` -> `v2`
- Updated dependencies
  - @alran/provider@2.0.0-canary.12
  - @alran/openai-compatible@1.0.0-canary.13
  - @alran/provider-utils@3.0.0-canary.13

## 1.0.0-canary.12

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.11
  - @alran/openai-compatible@1.0.0-canary.12
  - @alran/provider-utils@3.0.0-canary.12

## 1.0.0-canary.11

### Patch Changes

- 9301f86: refactor (image-model): rename `ImageModelV1` to `ImageModelV2`
- Updated dependencies
  - @alran/openai-compatible@1.0.0-canary.11
  - @alran/provider-utils@3.0.0-canary.11
  - @alran/provider@2.0.0-canary.10

## 1.0.0-canary.10

### Patch Changes

- Updated dependencies
  - @alran/openai-compatible@1.0.0-canary.10
  - @alran/provider@2.0.0-canary.9
  - @alran/provider-utils@3.0.0-canary.10

## 1.0.0-canary.9

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.8
  - @alran/openai-compatible@1.0.0-canary.9
  - @alran/provider-utils@3.0.0-canary.9

## 1.0.0-canary.8

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.8
  - @alran/provider@2.0.0-canary.7
  - @alran/openai-compatible@1.0.0-canary.8

## 1.0.0-canary.7

### Patch Changes

- fa49207: feat(providers/openai-compatible): convert to providerOptions
- 26735b5: chore(embedding-model): add v2 interface
- Updated dependencies
  - @alran/openai-compatible@1.0.0-canary.7
  - @alran/provider@2.0.0-canary.6
  - @alran/provider-utils@3.0.0-canary.7

## 1.0.0-canary.6

### Patch Changes

- Updated dependencies
  - @alran/openai-compatible@1.0.0-canary.6
  - @alran/provider@2.0.0-canary.5
  - @alran/provider-utils@3.0.0-canary.6

## 1.0.0-canary.5

### Patch Changes

- Updated dependencies [6f6bb89]
  - @alran/provider@2.0.0-canary.4
  - @alran/openai-compatible@1.0.0-canary.5
  - @alran/provider-utils@3.0.0-canary.5

## 1.0.0-canary.4

### Patch Changes

- Updated dependencies [d1a1aa1]
  - @alran/provider@2.0.0-canary.3
  - @alran/openai-compatible@1.0.0-canary.4
  - @alran/provider-utils@3.0.0-canary.4

## 1.0.0-canary.3

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.3
  - @alran/provider@2.0.0-canary.2
  - @alran/openai-compatible@1.0.0-canary.3

## 1.0.0-canary.2

### Patch Changes

- Updated dependencies
  - @alran/provider@2.0.0-canary.1
  - @alran/openai-compatible@1.0.0-canary.2
  - @alran/provider-utils@3.0.0-canary.2

## 1.0.0-canary.1

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@3.0.0-canary.1
  - @alran/openai-compatible@1.0.0-canary.1

## 1.0.0-canary.0

### Major Changes

- d5f588f: AI SDK 5

### Patch Changes

- Updated dependencies [d5f588f]
  - @alran/provider-utils@3.0.0-canary.0
  - @alran/openai-compatible@1.0.0-canary.0
  - @alran/provider@2.0.0-canary.0

## 0.2.5

### Patch Changes

- Updated dependencies [d186cca]
  - @alran/openai-compatible@0.2.5

## 0.2.4

### Patch Changes

- Updated dependencies [28be004]
  - @alran/provider-utils@2.2.3
  - @alran/openai-compatible@0.2.4

## 0.2.3

### Patch Changes

- Updated dependencies [b01120e]
  - @alran/provider-utils@2.2.2
  - @alran/openai-compatible@0.2.3

## 0.2.2

### Patch Changes

- Updated dependencies [a6b55cc]
  - @alran/openai-compatible@0.2.2

## 0.2.1

### Patch Changes

- Updated dependencies [f10f0fa]
  - @alran/provider-utils@2.2.1
  - @alran/openai-compatible@0.2.1

## 0.2.0

### Minor Changes

- 5bc638d: AI SDK 4.2

### Patch Changes

- Updated dependencies [5bc638d]
  - @alran/openai-compatible@0.2.0
  - @alran/provider@1.1.0
  - @alran/provider-utils@2.2.0

## 0.1.18

### Patch Changes

- Updated dependencies [d0c4659]
  - @alran/provider-utils@2.1.15
  - @alran/openai-compatible@0.1.17

## 0.1.17

### Patch Changes

- Updated dependencies [0bd5bc6]
  - @alran/provider@1.0.12
  - @alran/openai-compatible@0.1.16
  - @alran/provider-utils@2.1.14

## 0.1.16

### Patch Changes

- Updated dependencies [2e1101a]
  - @alran/provider@1.0.11
  - @alran/openai-compatible@0.1.15
  - @alran/provider-utils@2.1.13

## 0.1.15

### Patch Changes

- Updated dependencies [1531959]
  - @alran/provider-utils@2.1.12
  - @alran/openai-compatible@0.1.14

## 0.1.14

### Patch Changes

- 9dcc12d: feat (providers/fireworks): add qwq-32b model

## 0.1.13

### Patch Changes

- Updated dependencies [e1d3d42]
  - @alran/openai-compatible@0.1.13
  - @alran/provider@1.0.10
  - @alran/provider-utils@2.1.11

## 0.1.12

### Patch Changes

- Updated dependencies [ddf9740]
  - @alran/provider@1.0.9
  - @alran/openai-compatible@0.1.12
  - @alran/provider-utils@2.1.10

## 0.1.11

### Patch Changes

- Updated dependencies [2761f06]
  - @alran/provider@1.0.8
  - @alran/openai-compatible@0.1.11
  - @alran/provider-utils@2.1.9

## 0.1.10

### Patch Changes

- Updated dependencies [2e898b4]
  - @alran/provider-utils@2.1.8
  - @alran/openai-compatible@0.1.10

## 0.1.9

### Patch Changes

- Updated dependencies [3ff4ef8]
  - @alran/provider-utils@2.1.7
  - @alran/openai-compatible@0.1.9

## 0.1.8

### Patch Changes

- caf7d6f: fix (provider): extends providerv1 spec
- d89c3b9: feat (provider): add image model support to provider specification
- Updated dependencies [d89c3b9]
  - @alran/provider@1.0.7
  - @alran/openai-compatible@0.1.8
  - @alran/provider-utils@2.1.6

## 0.1.7

### Patch Changes

- Updated dependencies [f2c6c37]
  - @alran/openai-compatible@0.1.7

## 0.1.6

### Patch Changes

- Updated dependencies [3a602ca]
  - @alran/provider-utils@2.1.5
  - @alran/openai-compatible@0.1.6

## 0.1.5

### Patch Changes

- Updated dependencies [066206e]
  - @alran/provider-utils@2.1.4
  - @alran/openai-compatible@0.1.5

## 0.1.4

### Patch Changes

- 39e5c1f: feat (provider-utils): add getFromApi and response handlers for binary responses and status-code errors
- Updated dependencies [39e5c1f]
  - @alran/provider-utils@2.1.3
  - @alran/openai-compatible@0.1.4

## 0.1.3

### Patch Changes

- Updated dependencies [361fd08]
  - @alran/openai-compatible@0.1.3

## 0.1.2

### Patch Changes

- 3a58a2e: feat (ai/core): throw NoImageGeneratedError from generateImage when no predictions are returned.
- Updated dependencies
  - @alran/openai-compatible@0.1.2
  - @alran/provider-utils@2.1.2
  - @alran/provider@1.0.6

## 0.1.1

### Patch Changes

- Updated dependencies
  - @alran/provider-utils@2.1.1
  - @alran/openai-compatible@0.1.1
  - @alran/provider@1.0.5

## 0.1.0

### Minor Changes

- 62ba5ad: release: AI SDK 4.1

### Patch Changes

- Updated dependencies [62ba5ad]
  - @alran/openai-compatible@0.1.0
  - @alran/provider-utils@2.1.0

## 0.0.14

### Patch Changes

- Updated dependencies [00114c5]
  - @alran/provider-utils@2.0.8
  - @alran/openai-compatible@0.0.18

## 0.0.13

### Patch Changes

- Updated dependencies [ae57beb]
  - @alran/openai-compatible@0.0.17

## 0.0.12

### Patch Changes

- 218d001: feat (provider): Add maxImagesPerCall setting to all image providers.
- 971be76: feat (provider/fireworks): Send generateImage n parameter to Fireworks API as 'samples'.

## 0.0.11

### Patch Changes

- Updated dependencies [7611964]
  - @alran/openai-compatible@0.0.16

## 0.0.10

### Patch Changes

- 90fb95a: chore (provider-utils): switch to unified test server
- e6dfef4: feat (provider/fireworks): Support add'l image models.
- Updated dependencies
  - @alran/provider-utils@2.0.7
  - @alran/openai-compatible@0.0.15

## 0.0.9

### Patch Changes

- 19a2ce7: feat (provider/fireworks): Add image model support.
- 6337688: feat: change image generation errors to warnings
- Updated dependencies
  - @alran/provider@1.0.4
  - @alran/provider-utils@2.0.6
  - @alran/openai-compatible@0.0.14

## 0.0.8

### Patch Changes

- 546a458: feat (provider/fireworks): update common models

## 0.0.7

### Patch Changes

- Updated dependencies [6564812]
  - @alran/openai-compatible@0.0.13

## 0.0.6

### Patch Changes

- Updated dependencies [70003b8]
  - @alran/openai-compatible@0.0.12

## 0.0.5

### Patch Changes

- 5ed5e45: chore (config): Use ts-library.json tsconfig for no-UI libs.
- Updated dependencies
  - @alran/openai-compatible@0.0.11
  - @alran/provider-utils@2.0.5
  - @alran/provider@1.0.3

## 0.0.4

### Patch Changes

- Updated dependencies [baae8f4]
  - @alran/openai-compatible@0.0.10

## 0.0.3

### Patch Changes

- Updated dependencies [9c7653b]
  - @alran/openai-compatible@0.0.9

## 0.0.2

### Patch Changes

- Updated dependencies [6faab13]
  - @alran/openai-compatible@0.0.8

## 0.0.1

### Patch Changes

- ad2bf11: feat (provider/fireworks): Add Fireworks provider.
- Updated dependencies [ad2bf11]
  - @alran/openai-compatible@0.0.7
