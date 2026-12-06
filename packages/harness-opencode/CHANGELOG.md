# @alran/harness-opencode

## 1.0.201

### Patch Changes

- @alran/harness@1.0.198

## 1.0.200

### Patch Changes

- 02d3239: Prepare the independent Alran/Ottili AI SDK source fork and its initial package releases.
- Updated dependencies [02d3239]
  - @alran/harness@1.0.197
  - @alran/provider@4.0.40
  - @alran/provider-utils@5.0.86

## 1.0.199

### Patch Changes

- Updated dependencies [974e80e]
  - @alran/harness@1.0.196

## 1.0.198

### Patch Changes

- Updated dependencies [80d778a]
  - @alran/provider-utils@5.0.85
  - @alran/harness@1.0.195

## 1.0.197

### Patch Changes

- Updated dependencies [aa7cb79]
  - @alran/provider-utils@5.0.84
  - @alran/harness@1.0.194

## 1.0.196

### Patch Changes

- 12b1539: fix(harness-opencode): contain repository `AGENTS.md` symlinks in restrictive permission modes
- Updated dependencies [7fffff9]
- Updated dependencies [3334b4d]
- Updated dependencies [d84bf24]
  - @alran/harness@1.0.193

## 1.0.195

### Patch Changes

- @alran/harness@1.0.192

## 1.0.194

### Patch Changes

- @alran/harness@1.0.191

## 1.0.193

### Patch Changes

- @alran/harness@1.0.190

## 1.0.192

### Patch Changes

- 04a8f38: fix(harness): keep silent sandbox bridge connections alive with WebSocket pings and reconnect when a peer stops responding, controllable via `keepAliveMs` option for bridge-backed harness adapters
- Updated dependencies [1d2c2ff]
- Updated dependencies [04a8f38]
  - @alran/provider-utils@5.0.83
  - @alran/harness@1.0.189

## 1.0.191

### Patch Changes

- 486e08f: fix(harness-opencode): prevent nested `AGENTS.md` symlink from bypassing outside-workdir read approval
- Updated dependencies [679b5b5]
  - @alran/harness@1.0.188

## 1.0.190

### Patch Changes

- @alran/harness@1.0.187

## 1.0.189

### Patch Changes

- @alran/harness@1.0.186

## 1.0.188

### Patch Changes

- f630e0d: fix(harness): update bridge zod dependency to 4.6.7 to address GHSA-mrhx-c7xc-m3w5
- Updated dependencies [10ff0b1]
- Updated dependencies [e878ab3]
- Updated dependencies [d99098a]
  - @alran/provider@4.0.39
  - @alran/provider-utils@5.0.82
  - @alran/harness@1.0.185

## 1.0.187

### Patch Changes

- @alran/harness@1.0.184

## 1.0.186

### Patch Changes

- 71bef69: feat(harness): require approval for sensitive workspace file changes in `allow-edits` permission mode
- Updated dependencies [6d50947]
- Updated dependencies [71bef69]
  - @alran/provider-utils@5.0.81
  - @alran/harness@1.0.183

## 1.0.185

### Patch Changes

- Updated dependencies [2ebc78b]
- Updated dependencies [1a94af3]
- Updated dependencies [cb4fa52]
  - @alran/provider-utils@5.0.80
  - @alran/harness@1.0.182
  - @alran/provider@4.0.38

## 1.0.184

### Patch Changes

- aa4e711: fix(harness-opencode): ignore compacted tool parts in the bridge
  - @alran/harness@1.0.181

## 1.0.183

### Patch Changes

- Updated dependencies [4311fa1]
- Updated dependencies [4311fa1]
  - @alran/provider-utils@5.0.79
  - @alran/harness@1.0.180

## 1.0.182

### Patch Changes

- 0fc1f13: chore(harness): update harness adapter underlying SDKs to their latest releases
- c849d37: feat(harness): use public-key cryptography instead of token for sandbox bridge communication
- Updated dependencies [c849d37]
- Updated dependencies [7f1c01e]
- Updated dependencies [88b9575]
  - @alran/harness@1.0.179
  - @alran/provider-utils@5.0.78

## 1.0.181

### Patch Changes

- Updated dependencies [9f37b45]
  - @alran/provider-utils@5.0.77
  - @alran/harness@1.0.178

## 1.0.180

### Patch Changes

- @alran/harness@1.0.177

## 1.0.179

### Patch Changes

- a97f490: fix(harness-opencode): add `auth: 'direct'` to use the selected provider's credentials or native subscription when `VERCEL_OIDC_TOKEN` or `AI_GATEWAY_API_KEY` is set
- Updated dependencies [6400cf8]
- Updated dependencies [f608c05]
- Updated dependencies [cab9c1f]
- Updated dependencies [c70adf6]
  - @alran/provider-utils@5.0.76
  - @alran/provider@4.0.37
  - @alran/harness@1.0.176

## 1.0.178

### Patch Changes

- 89e6bc9: Read OpenCode subscriptions from `~/.local/share/opencode/auth.json` on Windows, where OpenCode stores them, and keep `~/.opencode/auth.json` as a fallback for the GitLab auth plugin.
- a54f0fd: fix(harness): abort a running turn when its host disconnects for good
- f779a62: fix(harness-opencode): ensure Google and Mistral models use OpenAI compatible endpoint when used with AI Gateway
- Updated dependencies [8e8033a]
- Updated dependencies [a54f0fd]
  - @alran/harness@1.0.175

## 1.0.177

### Patch Changes

- 138d66e: fix(harness-opencode): make GitLab credential brokering specific to chat route requests
- 3af9d06: fix(harness-opencode): require approval when accessing files outside of workDir with permission modes `allow-reads` and `allow-edits`
- 30548ee: fix(harness-opencode): ensure OpenCode ignores repo-specific settings
- Updated dependencies [36802d4]
- Updated dependencies [e0143b0]
- Updated dependencies [934100c]
- Updated dependencies [892af4d]
- Updated dependencies [3bf70f8]
- Updated dependencies [89aff56]
- Updated dependencies [41465fd]
- Updated dependencies [9754014]
- Updated dependencies [4bb73b0]
- Updated dependencies [2e44144]
  - @alran/provider@4.0.36
  - @alran/harness@1.0.174
  - @alran/provider-utils@5.0.75

## 1.0.176

### Patch Changes

- Updated dependencies [fa15312]
  - @alran/provider-utils@5.0.74
  - @alran/harness@1.0.173

## 1.0.175

### Patch Changes

- Updated dependencies [51ca5b7]
- Updated dependencies [8a20b57]
- Updated dependencies [dc6f1c3]
- Updated dependencies [4ae6986]
  - @alran/provider-utils@5.0.73
  - @alran/harness@1.0.172

## 1.0.174

### Patch Changes

- @alran/harness@1.0.171

## 1.0.173

### Patch Changes

- 504536a: Send a tool call to the host before its approval request. OpenCode asks for permission while the call is still pending and reports it as running only afterwards, so with `allow-reads` or `allow-edits` the approval request reached `HarnessAgent` first and the turn failed with "emitted approval request ... for unknown tool call".

## 1.0.172

### Patch Changes

- @alran/harness@1.0.170

## 1.0.171

### Patch Changes

- Updated dependencies [7716e18]
- Updated dependencies [5c247e9]
- Updated dependencies [dcd2f8d]
  - @alran/provider-utils@5.0.72
  - @alran/provider@4.0.35
  - @alran/harness@1.0.169

## 1.0.170

### Patch Changes

- Updated dependencies [033f8d9]
- Updated dependencies [e7a8988]
- Updated dependencies [2c12e25]
- Updated dependencies [61a315e]
- Updated dependencies [6eab0f7]
  - @alran/harness@1.0.168
  - @alran/provider-utils@5.0.71

## 1.0.169

### Patch Changes

- 726a1cc: fix(harness): copy bridge lockfile as `pnpm-lockfile.yaml` in `dist/` so `pnpm pack` includes it in published tarballs
  - @alran/harness@1.0.167

## 1.0.168

### Patch Changes

- Updated dependencies [57086ff]
- Updated dependencies [95348b3]
  - @alran/provider-utils@5.0.70
  - @alran/harness@1.0.166

## 1.0.167

### Patch Changes

- Updated dependencies [e64ed82]
  - @alran/provider-utils@5.0.69
  - @alran/harness@1.0.165

## 1.0.166

### Patch Changes

- a9837eb: feat(harness): provide shared utils for bridge-backed adapters to manage web socket connection and bridge handshake
- e729d58: chore(docs): update `README.md` for consistent format and to avoid duplication
- Updated dependencies [5475347]
- Updated dependencies [a9837eb]
- Updated dependencies [e729d58]
  - @alran/provider@4.0.34
  - @alran/harness@1.0.164
  - @alran/provider-utils@5.0.68

## 1.0.165

### Patch Changes

- @alran/harness@1.0.163

## 1.0.164

### Patch Changes

- @alran/harness@1.0.162

## 1.0.163

### Patch Changes

- Updated dependencies [8202f5b]
- Updated dependencies [85d84a1]
  - @alran/provider-utils@5.0.67
  - @alran/provider@4.0.33
  - @alran/harness@1.0.161

## 1.0.162

### Patch Changes

- Updated dependencies [10026d1]
  - @alran/provider@4.0.32
  - @alran/harness@1.0.160
  - @alran/provider-utils@5.0.66

## 1.0.161

### Patch Changes

- Updated dependencies [b089ce8]
- Updated dependencies [39a776b]
  - @alran/provider-utils@5.0.65
  - @alran/harness@1.0.159

## 1.0.160

### Patch Changes

- f2c2a20: feat(harness-opencode): add support for image input
  - @alran/harness@1.0.158

## 1.0.159

### Patch Changes

- Updated dependencies [0c2a9de]
- Updated dependencies [200c47f]
- Updated dependencies [ca2a9f7]
  - @alran/provider@4.0.31
  - @alran/provider-utils@5.0.64
  - @alran/harness@1.0.157

## 1.0.158

### Patch Changes

- @alran/harness@1.0.156

## 1.0.157

### Patch Changes

- Updated dependencies [60cc252]
  - @alran/provider@4.0.30
  - @alran/harness@1.0.155
  - @alran/provider-utils@5.0.63

## 1.0.156

### Patch Changes

- Updated dependencies [0957554]
  - @alran/provider@4.0.29
  - @alran/provider-utils@5.0.62
  - @alran/harness@1.0.154

## 1.0.155

### Patch Changes

- Updated dependencies [130e871]
  - @alran/provider@4.0.28
  - @alran/harness@1.0.153
  - @alran/provider-utils@5.0.61

## 1.0.154

### Patch Changes

- 4131de3: feat(harness-opencode): support native built-in tool filtering
- 3f0c878: fix(harness-opencode): continue turns paused for a tool approval or tool result instead of hanging
- 25ec1b2: fix(harness-opencode): install `ripgrep` universally via NPM
- Updated dependencies [2e89fa4]
  - @alran/provider-utils@5.0.60
  - @alran/harness@1.0.152

## 1.0.153

### Patch Changes

- 6c65131: feat(harness): consistently support parallel and sequential tool approvals
- 1bebfcf: feat(harness): add support for tools with `toModelOutput()` transformation
- Updated dependencies [6c65131]
- Updated dependencies [1bebfcf]
  - @alran/harness@1.0.151

## 1.0.152

### Patch Changes

- Updated dependencies [6617f11]
- Updated dependencies [aae69cb]
- Updated dependencies [a7a66f5]
- Updated dependencies [52e3f53]
- Updated dependencies [6c0295c]
  - @alran/harness@1.0.150

## 1.0.151

### Patch Changes

- 4affc19: fix(harness-opencode): pass host tool schemas by file to avoid OpenCode spawn failures
- 409da36: fix(harness-opencode): keep observation metadata out of native tool arguments
- Updated dependencies [9667bf2]
- Updated dependencies [e57803c]
- Updated dependencies [81663cc]
  - @alran/provider-utils@5.0.59
  - @alran/provider@4.0.27
  - @alran/harness@1.0.149

## 1.0.150

### Patch Changes

- @alran/harness@1.0.148

## 1.0.149

### Patch Changes

- c357e52: chore(harness): update primary harness SDKs to their latest versions
  - @alran/harness@1.0.147

## 1.0.148

### Patch Changes

- Updated dependencies [4dbc902]
  - @alran/provider@4.0.26
  - @alran/harness@1.0.146
  - @alran/provider-utils@5.0.58

## 1.0.147

### Patch Changes

- @alran/harness@1.0.145

## 1.0.146

### Patch Changes

- Updated dependencies [9184a35]
  - @alran/provider@4.0.25
  - @alran/provider-utils@5.0.57
  - @alran/harness@1.0.144

## 1.0.145

### Patch Changes

- 9d84fad: chore(harness): ensure ACP and MCP dependencies use the latest version and are aligned across adapters
- Updated dependencies [c4a5c8d]
- Updated dependencies [50ac48b]
- Updated dependencies [e8af189]
  - @alran/harness@1.0.143

## 1.0.144

### Patch Changes

- 214d52c: fix(harness): update from vulnerable `proxy-addr` 2.0.7 dependency
  - @alran/harness@1.0.142

## 1.0.143

### Patch Changes

- Updated dependencies [d3bcad9]
  - @alran/provider@4.0.24
  - @alran/harness@1.0.141
  - @alran/provider-utils@5.0.56

## 1.0.142

### Patch Changes

- Updated dependencies [fc1e19e]
- Updated dependencies [5094ebd]
- Updated dependencies [268225c]
- Updated dependencies [0af2f7c]
- Updated dependencies [4c6979c]
  - @alran/provider-utils@5.0.55
  - @alran/provider@4.0.23
  - @alran/harness@1.0.140

## 1.0.141

### Patch Changes

- Updated dependencies [2959d35]
- Updated dependencies [e7da240]
- Updated dependencies [59116e6]
  - @alran/provider@4.0.22
  - @alran/provider-utils@5.0.54
  - @alran/harness@1.0.139

## 1.0.140

### Patch Changes

- @alran/harness@1.0.138

## 1.0.139

### Patch Changes

- @alran/harness@1.0.137

## 1.0.138

### Patch Changes

- @alran/harness@1.0.136

## 1.0.137

### Patch Changes

- 82b6142: fix(harness-opencode): stop aborted OpenCode turns before starting the next turn
- Updated dependencies [8c65988]
- Updated dependencies [8182916]
- Updated dependencies [527a163]
  - @alran/provider@4.0.21
  - @alran/provider-utils@5.0.53
  - @alran/harness@1.0.135

## 1.0.136

### Patch Changes

- ede5b89: chore: migrate package builds from tsup to tsdown
- Updated dependencies [ede5b89]
  - @alran/harness@1.0.134
  - @alran/provider@4.0.20
  - @alran/provider-utils@5.0.52

## 1.0.135

### Patch Changes

- b2049fa: fix(harness): expose `resolveSandboxCredentialEnvironment()` helper in favor of `createSandboxCredentialEnvironment()` and use it across bridge backed adapters
- Updated dependencies [b2049fa]
- Updated dependencies [11f0e71]
- Updated dependencies [2b9195b]
- Updated dependencies [446725d]
  - @alran/harness@1.0.133

## 1.0.134

### Patch Changes

- @alran/harness@1.0.132

## 1.0.133

### Patch Changes

- c2511c1: fix: use standards-compliant User-Agent header
- Updated dependencies [c2511c1]
  - @alran/provider-utils@5.0.51
  - @alran/harness@1.0.131

## 1.0.132

### Patch Changes

- @alran/harness@1.0.130

## 1.0.131

### Patch Changes

- 8c195c0: fix(harness-opencode): resolve and broker Google API keys for OpenCode
- Updated dependencies [e3605f6]
- Updated dependencies [e5aeb11]
- Updated dependencies [d99d6dc]
  - @alran/provider-utils@5.0.50
  - @alran/harness@1.0.129

## 1.0.130

### Patch Changes

- @alran/harness@1.0.128

## 1.0.129

### Patch Changes

- @alran/harness@1.0.127

## 1.0.128

### Patch Changes

- af9597b: Compile packages for ES2022 runtime target
- Updated dependencies [af9597b]
- Updated dependencies [31742b9]
- Updated dependencies [bc49f78]
  - @alran/harness@1.0.126
  - @alran/provider-utils@5.0.49

## 1.0.127

### Patch Changes

- Updated dependencies [be877ff]
  - @alran/provider-utils@5.0.48
  - @alran/harness@1.0.125

## 1.0.126

### Patch Changes

- Updated dependencies [40231b6]
  - @alran/harness@1.0.124

## 1.0.125

### Patch Changes

- 9c8c0c1: feat (harness): keep harness-generated state out of the sandbox workspace. The framework and every bridge adapter now resolve their generated state — bootstrap recipes and their dependencies (`.harness-bootstrap/…`) and per-session run state (`.agent-runs/…`) — through the new `harnessV1StateDirectory()` helper, which always resolves to a fixed directory (`~/.ai-sdk-harness`) under the sandbox's own HOME, never the sandbox's working directory. This is not configurable: every sandbox provider gets the same layout, so harness infrastructure never lands in a user-owned workspace. This changes the on-disk layout for every provider (a breaking change, acceptable given the experimental nature of this API) — sandboxes bootstrapped under the previous layout re-bootstrap once under the new path.
- 771e74b: chore: enable dead code lint rules
- Updated dependencies [fe07867]
- Updated dependencies [a4b0940]
- Updated dependencies [9c8c0c1]
- Updated dependencies [771e74b]
- Updated dependencies [7115a3f]
  - @alran/provider-utils@5.0.47
  - @alran/harness@1.0.123

## 1.0.124

### Patch Changes

- @alran/harness@1.0.122
- @alran/provider-utils@5.0.46

## 1.0.123

### Patch Changes

- 3ea56bc: fix(harness): make bridge asset resolution compatible with Turbopack (and thus Next.js 16)
- Updated dependencies [3ea56bc]
  - @alran/harness@1.0.121

## 1.0.122

### Patch Changes

- @alran/harness@1.0.120

## 1.0.121

### Patch Changes

- 2adbb77: feat(harness): update underlying harness SDKs to their latest versions
- Updated dependencies [125f493]
  - @alran/harness@1.0.119

## 1.0.120

### Patch Changes

- d975097: feat(harness): add `AbortSignal` to `SandboxChannel.connect`, plus a `sleep()` helper function
- 01a671a: fix(harness-opencode): allow external directory access with `permissionMode: "allow-all"`
- 80b969d: feat(harness-opencode): allow consumers to configure bridge reconnect timing
- Updated dependencies [d975097]
- Updated dependencies [b2baeba]
  - @alran/harness@1.0.118

## 1.0.119

### Patch Changes

- Updated dependencies [2973485]
- Updated dependencies [a4db5ea]
- Updated dependencies [2937ea2]
  - @alran/provider-utils@5.0.45
  - @alran/harness@1.0.117

## 1.0.118

### Patch Changes

- Updated dependencies [0455398]
  - @alran/provider-utils@5.0.44
  - @alran/harness@1.0.116

## 1.0.117

### Patch Changes

- @alran/harness@1.0.115

## 1.0.116

### Patch Changes

- Updated dependencies [215b25e]
- Updated dependencies [d4d96bf]
- Updated dependencies [3456e2c]
- Updated dependencies [c4e76de]
  - @alran/provider-utils@5.0.43
  - @alran/harness@1.0.114

## 1.0.115

### Patch Changes

- 0185c4d: fix(harness-opencode): refresh warm runtimes when native configuration changes
- b3c82fd: fix(harness-opencode): preserve native compaction events without leaking internal summary text
- Updated dependencies [91c2128]
- Updated dependencies [2cd80b3]
- Updated dependencies [2fa5e0e]
  - @alran/provider-utils@5.0.42
  - @alran/harness@1.0.113

## 1.0.114

### Patch Changes

- @alran/harness@1.0.112
- @alran/provider-utils@5.0.41

## 1.0.113

### Patch Changes

- 92c3974: fix(harness-opencode): preserve host tool enum constraints and default metadata
  - @alran/harness@1.0.111

## 1.0.112

### Patch Changes

- @alran/harness@1.0.110

## 1.0.111

### Patch Changes

- @alran/harness@1.0.109

## 1.0.110

### Patch Changes

- cdc12a1: feat(harness): add support for using adapter-native subscriptions where available
- Updated dependencies [4d1bf28]
- Updated dependencies [cdc12a1]
- Updated dependencies [d70a334]
- Updated dependencies [81ba84c]
- Updated dependencies [813bb36]
- Updated dependencies [c43e4b7]
  - @alran/harness@1.0.108
  - @alran/provider-utils@5.0.40

## 1.0.109

### Patch Changes

- @alran/harness@1.0.107
- @alran/provider-utils@5.0.39

## 1.0.108

### Patch Changes

- @alran/harness@1.0.106
- @alran/provider-utils@5.0.38

## 1.0.107

### Patch Changes

- @alran/harness@1.0.105

## 1.0.106

### Patch Changes

- c04ded8: chore(harness): remove formerly deprecated `model` and `modelId` config on harness adapter settings
- Updated dependencies [c04ded8]
  - @alran/harness@1.0.104

## 1.0.105

### Patch Changes

- Updated dependencies [9e1d1b2]
- Updated dependencies [a495511]
  - @alran/provider-utils@5.0.37
  - @alran/harness@1.0.103

## 1.0.104

### Patch Changes

- eeed977: feat(harness): allow passing arbitrary headers with inference requests via `headers` property in `HarnessAgentSettings`
- a39c8bf: chore(harness): clarify `writeSkills` helper intent to require materializing skills in HOME directory
- Updated dependencies [fe86f8f]
- Updated dependencies [255cccf]
- Updated dependencies [eeed977]
- Updated dependencies [a39c8bf]
  - @alran/harness@1.0.102

## 1.0.103

### Patch Changes

- 951c54d: feat(harness): support `askUserQuestions` tool including support for normalization across harness adapters
- Updated dependencies [951c54d]
  - @alran/harness@1.0.101

## 1.0.102

### Patch Changes

- 0c37bf0: fix(harness): avoid warning about lack of credential brokering support when `credentialForwarding` callback is used to replace all credentials with ephemeral fake secrets
- Updated dependencies [0c37bf0]
  - @alran/harness@1.0.100

## 1.0.101

### Patch Changes

- Updated dependencies [6bcc0f8]
  - @alran/provider-utils@5.0.36
  - @alran/harness@1.0.99

## 1.0.100

### Patch Changes

- Updated dependencies [5190b67]
  - @alran/provider-utils@5.0.35
  - @alran/harness@1.0.98

## 1.0.99

### Patch Changes

- @alran/harness@1.0.97

## 1.0.98

### Patch Changes

- c0c7fac: feat(harness): add reusable `createReadBridgeAsset()` helper function
- Updated dependencies [c0c7fac]
  - @alran/harness@1.0.96

## 1.0.97

### Patch Changes

- c1941f0: fix(harness-opencode): emit per-step token usage and cost for task-linked OpenCode subagent sessions as raw stream events
- 371e954: feat(harness): add `createBridgeToken()` and `withBridgeToken()` helpers for bridge backed harness adapters
- 62f481f: fix(harness): fix bridge resolution to no longer look for an alternative path which could cause Turbopack errors
- Updated dependencies [371e954]
- Updated dependencies [87b4858]
  - @alran/harness@1.0.95

## 1.0.96

### Patch Changes

- 8961fde: feat(harness): allow changing `model` between turns via call options
- Updated dependencies [8961fde]
- Updated dependencies [eb59f2a]
  - @alran/harness@1.0.94
  - @alran/provider-utils@5.0.34

## 1.0.95

### Patch Changes

- b1fd1bb: feat(harness-opencode): pass native OpenCode configuration through the adapter
- 7608210: feat(harness): add `model` parameter to `HarnessAgent` instead of having each harness adapter support it on their own constructor functions
- f7bd978: chore(harness): update underlying adapter SDKs to their latest versions
- 14d4fc0: feat(harness): allow changing harness settings between turns via `prepareCall()` support on `HarnessAgent`
- Updated dependencies [cc9f6ce]
- Updated dependencies [7608210]
- Updated dependencies [6f8a2d7]
- Updated dependencies [14d4fc0]
- Updated dependencies [90192f1]
  - @alran/harness@1.0.93
  - @alran/provider-utils@5.0.33

## 1.0.94

### Patch Changes

- e0d7cfb: feat(harness): allow harness sessions to optionally authenticate from an isolated environment supplied through the `auth` option, and remove support for the formerly deprecated legacy auth options types
- Updated dependencies [e0d7cfb]
  - @alran/harness@1.0.92

## 1.0.93

### Patch Changes

- 928f018: fix(harness-opencode): prevent headless OpenCode sessions from hanging when a model tries to use the interactive question tool

## 1.0.92

### Patch Changes

- eccb89e: fix(harness-opencode): authorize host tools and resolve permissions for task-linked subagents.
  - @alran/harness@1.0.91

## 1.0.91

### Patch Changes

- 0e590d2: feat(harness): harden credential brokering to only apply with correct ephemeral secret
- Updated dependencies [3e125ba]
- Updated dependencies [0e590d2]
  - @alran/provider-utils@5.0.32
  - @alran/harness@1.0.90

## 1.0.90

### Patch Changes

- @alran/harness@1.0.89

## 1.0.89

### Patch Changes

- Updated dependencies [32349cc]
- Updated dependencies [a9782e1]
- Updated dependencies [35841f5]
- Updated dependencies [d2f3353]
  - @alran/harness@1.0.88
  - @alran/provider-utils@5.0.31

## 1.0.88

### Patch Changes

- 79186d1: Allow pinned OpenCode and Grok Build install scripts during pnpm 11 sandbox bootstrap.
- 8a15038: feat(harness): add `credentialForwarding` setting to bridge backed harness adapters for granular control
- Updated dependencies [8a15038]
  - @alran/harness@1.0.87
  - @alran/provider-utils@5.0.30

## 1.0.87

### Patch Changes

- @alran/harness@1.0.86

## 1.0.86

### Patch Changes

- Updated dependencies [b74971f]
- Updated dependencies [fa6af57]
  - @alran/provider-utils@5.0.29
  - @alran/harness@1.0.85

## 1.0.85

### Patch Changes

- @alran/harness@1.0.84

## 1.0.84

### Patch Changes

- @alran/harness@1.0.83

## 1.0.83

### Patch Changes

- @alran/harness@1.0.82

## 1.0.82

### Patch Changes

- Updated dependencies [7f50d28]
  - @alran/harness@1.0.81

## 1.0.81

### Patch Changes

- @alran/harness@1.0.80

## 1.0.80

### Patch Changes

- @alran/harness@1.0.79

## 1.0.79

### Patch Changes

- eace6fb: feat(harness): add experimental support for steering agent conversations mid-turn
- c0595b4: feat(harness): support passing a filesystem and process restricted sandbox session to `HarnessAgentSession`, using fallbacks in favor of the preferred network sandbox session methods
- Updated dependencies [eace6fb]
- Updated dependencies [c0595b4]
  - @alran/harness@1.0.78

## 1.0.78

### Patch Changes

- Updated dependencies [e6087c9]
  - @alran/provider-utils@5.0.28
  - @alran/harness@1.0.77

## 1.0.77

### Patch Changes

- 0cb7c76: fix(harness-opencode): prevent interrupted resumed turns from replaying a previous assistant response as a successful reply
- Updated dependencies [fc1970b]
  - @alran/harness@1.0.76

## 1.0.76

### Patch Changes

- Updated dependencies [d300737]
  - @alran/harness@1.0.75

## 1.0.75

### Patch Changes

- @alran/harness@1.0.74

## 1.0.74

### Patch Changes

- 62a9c2a: feat(harness): add support for structured output to `HarnessAgent` via `output` property
- Updated dependencies [62a9c2a]
- Updated dependencies [d25cae2]
  - @alran/harness@1.0.73

## 1.0.73

### Patch Changes

- 69bb613: feat(harness): support request transformations in network sandbox abstraction and use it to apply credential brokering when available
- 52bc889: feat(harness): add `getPortEndpoint()` as more comprehensive replacement to `getPortUrl()` (now deprecated) in `HarnessV1NetworkSandboxSession`
- 4cd4989: chore(harness): decouple bridge based harness bootstrap recipe logic from dynamic params and enforce unique harnesses in `prepareSandboxForHarness()` helper
- 02af883: fix(harness-opencode): enhance local OpenCode server behavior
- Updated dependencies [69bb613]
- Updated dependencies [52bc889]
- Updated dependencies [4cd4989]
  - @alran/harness@1.0.72

## 1.0.72

### Patch Changes

- 83fe754: chore(harness): simplify the `auth` param to be a simple string to choose the auth method
- Updated dependencies [8d717b3]
  - @alran/harness@1.0.71

## 1.0.71

### Patch Changes

- @alran/harness@1.0.70

## 1.0.70

### Patch Changes

- @alran/harness@1.0.69

## 1.0.69

### Patch Changes

- @alran/harness@1.0.68

## 1.0.68

### Patch Changes

- Updated dependencies [7fbfc6d]
  - @alran/provider-utils@5.0.27
  - @alran/harness@1.0.67

## 1.0.67

### Patch Changes

- 9ee30bf: fix(harness): pass instructions appended to system / developer prompt instead of using the workaround of first user prompt
- Updated dependencies [9ee30bf]
  - @alran/harness@1.0.66

## 1.0.66

### Patch Changes

- ecd9169: fix(harness-opencode): authorize legacy host tool relay calls using raw tool input
- a03ff6c: feat(harness): add support for per-harness MCP servers
- fc3baaf: feat(harness): add optional `mintBridgeToken(sandboxId)` to harness settings to control the bridge token value
- Updated dependencies [401a4ba]
- Updated dependencies [a03ff6c]
  - @alran/provider-utils@5.0.26
  - @alran/harness@1.0.65

## 1.0.65

### Patch Changes

- Updated dependencies [81cd026]
  - @alran/provider-utils@5.0.25
  - @alran/harness@1.0.64

## 1.0.64

### Patch Changes

- Updated dependencies [1937bef]
  - @alran/provider-utils@5.0.24
  - @alran/harness@1.0.63

## 1.0.63

### Patch Changes

- Updated dependencies [25c9120]
  - @alran/harness@1.0.62

## 1.0.62

### Patch Changes

- @alran/harness@1.0.61
- @alran/provider-utils@5.0.23

## 1.0.61

### Patch Changes

- @alran/harness@1.0.60

## 1.0.60

### Patch Changes

- Updated dependencies [2b60826]
- Updated dependencies [81bcf2e]
  - @alran/provider-utils@5.0.22
  - @alran/harness@1.0.59

## 1.0.59

### Patch Changes

- Updated dependencies [1bec07d]
  - @alran/provider-utils@5.0.21
  - @alran/harness@1.0.58

## 1.0.58

### Patch Changes

- Updated dependencies [160ccdb]
  - @alran/provider-utils@5.0.20
  - @alran/harness@1.0.57

## 1.0.57

### Patch Changes

- @alran/harness@1.0.56
- @alran/provider-utils@5.0.19

## 1.0.56

### Patch Changes

- 8f10600: fix(harness): rename harness bridge `detach` to `stop` and `shutdown` to `destroy` for clarity
- Updated dependencies [2c0a8aa]
- Updated dependencies [861d423]
- Updated dependencies [8f10600]
  - @alran/harness@1.0.55

## 1.0.55

### Patch Changes

- @alran/harness@1.0.54

## 1.0.54

### Patch Changes

- bdde5d9: fix(harness): avoid placing harness bootstrap files in `/tmp` and instead use sandbox working directory
- Updated dependencies [5fc7da5]
- Updated dependencies [bdde5d9]
- Updated dependencies [93b2acd]
  - @alran/provider-utils@5.0.18
  - @alran/harness@1.0.53

## 1.0.53

### Patch Changes

- 2d9c434: fix(harness-opencode): avoid bridge import from provider-utils and rely on more granular types
  - @alran/harness@1.0.52

## 1.0.52

### Patch Changes

- Updated dependencies [fa95504]
- Updated dependencies [226a679]
  - @alran/provider-utils@5.0.17
  - @alran/harness@1.0.51

## 1.0.51

### Patch Changes

- @alran/harness@1.0.50

## 1.0.50

### Patch Changes

- d8210b6: chore: centralize record type guards in provider-utils
- Updated dependencies [d8210b6]
- Updated dependencies [b192878]
  - @alran/provider-utils@5.0.16
  - @alran/harness@1.0.49

## 1.0.49

### Patch Changes

- Updated dependencies [1659cd5]
- Updated dependencies [6a5bdff]
  - @alran/provider-utils@5.0.15
  - @alran/harness@1.0.48

## 1.0.48

### Patch Changes

- @alran/harness@1.0.47

## 1.0.47

### Patch Changes

- @alran/harness@1.0.46

## 1.0.46

### Patch Changes

- Updated dependencies [0c464d9]
- Updated dependencies [c49380c]
  - @alran/provider-utils@5.0.14
  - @alran/harness@1.0.45

## 1.0.45

### Patch Changes

- @alran/harness@1.0.44
- @alran/provider-utils@5.0.13

## 1.0.44

### Patch Changes

- ea3063f: fix(harness): remove broken bridge `channel.interrupt()` layer and its usage
- Updated dependencies [a9a22e1]
- Updated dependencies [9e4e816]
- Updated dependencies [ea3063f]
  - @alran/harness@1.0.43

## 1.0.43

### Patch Changes

- @alran/harness@1.0.42

## 1.0.42

### Patch Changes

- 07c977a: chore(harness): refactor bridge code to break out stream event emission from launcher to make it testable
- c6e75d5: fix(harness-opencode): fix OpenCode missing model ID in telemetry
- Updated dependencies [a94425b]
- Updated dependencies [2de0611]
  - @alran/harness@1.0.41

## 1.0.41

### Patch Changes

- Updated dependencies [59a2306]
- Updated dependencies [5f65e61]
  - @alran/harness@1.0.40

## 1.0.40

### Patch Changes

- Updated dependencies [86a84c9]
  - @alran/harness@1.0.39

## 1.0.39

### Patch Changes

- f5cdb2d: chore(harness): update primary SDK dependencies
- Updated dependencies [02ffdcb]
- Updated dependencies [76cb673]
  - @alran/provider-utils@5.0.12
  - @alran/harness@1.0.38

## 1.0.38

### Patch Changes

- ab7f97a: fix(harness-opencode): route OpenCode reasoning deltas to the reasoning part instead of duplicating them as text
- Updated dependencies [b460541]
- Updated dependencies [079591e]
  - @alran/harness@1.0.37

## 1.0.37

### Patch Changes

- Updated dependencies [cd06458]
  - @alran/provider-utils@5.0.11
  - @alran/harness@1.0.36

## 1.0.36

### Patch Changes

- @alran/harness@1.0.35

## 1.0.35

### Patch Changes

- @alran/harness@1.0.34

## 1.0.34

### Patch Changes

- @alran/harness@1.0.33

## 1.0.33

### Patch Changes

- Updated dependencies [31c7be8]
  - @alran/provider-utils@5.0.10
  - @alran/harness@1.0.32

## 1.0.32

### Patch Changes

- @alran/harness@1.0.31

## 1.0.31

### Patch Changes

- Updated dependencies [4be62c1]
- Updated dependencies [7805e4a]
- Updated dependencies [cd12954]
  - @alran/provider-utils@5.0.9
  - @alran/harness@1.0.30

## 1.0.30

### Patch Changes

- Updated dependencies [e193290]
  - @alran/provider-utils@5.0.8
  - @alran/harness@1.0.29

## 1.0.29

### Patch Changes

- @alran/harness@1.0.28

## 1.0.28

### Patch Changes

- c93803d: fix(harness): improve CLI relay tool invocation logic

## 1.0.27

### Patch Changes

- @alran/harness@1.0.27

## 1.0.26

### Patch Changes

- @alran/harness@1.0.26

## 1.0.25

### Patch Changes

- 79fa6bc: fix(harness-opencode): fix OpenCode hitting `undici` headers timeout during long turns
- Updated dependencies [44e988a]
  - @alran/harness@1.0.25

## 1.0.24

### Patch Changes

- @alran/harness@1.0.24

## 1.0.23

### Patch Changes

- 39c8276: fix(harness): improve opaque sandbox bridge error handling
- 91fe6d8: fix(harness): emit `finish-step` stream parts correctly per the underlying model steps
- Updated dependencies [39c8276]
- Updated dependencies [91fe6d8]
- Updated dependencies [0be5014]
  - @alran/harness@1.0.23

## 1.0.22

### Patch Changes

- @alran/harness@1.0.22
- @alran/provider-utils@5.0.7

## 1.0.21

### Patch Changes

- Updated dependencies [ac306ed]
  - @alran/provider-utils@5.0.6
  - @alran/harness@1.0.21

## 1.0.20

### Patch Changes

- b2d0306: feat(harness): send `User-Agent` and `x-client-app` headers in harness adapters
- Updated dependencies [b7aa06a]
  - @alran/harness@1.0.20

## 1.0.19

### Patch Changes

- @alran/harness@1.0.19

## 1.0.18

### Patch Changes

- @alran/harness@1.0.18

## 1.0.17

### Patch Changes

- Updated dependencies [5c5c0f5]
  - @alran/provider-utils@5.0.5
  - @alran/harness@1.0.17

## 1.0.16

### Patch Changes

- @alran/harness@1.0.16

## 1.0.15

### Patch Changes

- Updated dependencies [c6f5e62]
  - @alran/provider-utils@5.0.4
  - @alran/harness@1.0.15

## 1.0.14

### Patch Changes

- @alran/harness@1.0.14

## 1.0.13

### Patch Changes

- Updated dependencies [8c616f0]
  - @alran/provider-utils@5.0.3
  - @alran/harness@1.0.13

## 1.0.12

### Patch Changes

- 7859cea: feat(harness): add tool filtering via `activeTools` and `inactiveTools`
- c857346: feat(harness): add utility functions for certain duplicated layers in harnesses
- Updated dependencies [7859cea]
- Updated dependencies [c857346]
  - @alran/harness@1.0.12

## 1.0.11

### Patch Changes

- 2933383: fix(harness): fix harness relay auth
  - @alran/harness@1.0.11

## 1.0.10

### Patch Changes

- @alran/harness@1.0.10
- @alran/provider-utils@5.0.2

## 1.0.9

### Patch Changes

- @alran/harness@1.0.9

## 1.0.8

### Patch Changes

- @alran/harness@1.0.8

## 1.0.7

### Patch Changes

- @alran/harness@1.0.7

## 1.0.6

### Patch Changes

- Updated dependencies [6a436e3]
  - @alran/provider-utils@5.0.1
  - @alran/harness@1.0.6

## 1.0.5

### Patch Changes

- ba6d510: chore: fix deprecated use of zod `.passthrough()`
  - @alran/harness@1.0.5

## 1.0.4

### Patch Changes

- c493634: fix(harness): fix harness Zod usage to be v3/v4 compatible
- Updated dependencies [c493634]
  - @alran/harness@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies [51d10a0]
  - @alran/harness@1.0.3

## 1.0.2

### Patch Changes

- @alran/harness@1.0.2

## 1.0.1

### Patch Changes

- @alran/harness@1.0.1

## 1.0.0

### Major Changes

- 34158ac: feat(harness-opencode): implement harness adapter for OpenCode

### Patch Changes

## 1.0.0-beta.1

### Patch Changes

- @alran/harness@1.0.0-beta.27

## 1.0.0-beta.0

### Major Changes

- 34158ac: feat(harness-opencode): implement harness adapter for OpenCode

### Patch Changes

- Updated dependencies [a83a367]
  - @alran/harness@1.0.0-beta.26
