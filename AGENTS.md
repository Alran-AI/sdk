# Alran / Ottili AI SDK repository

This repository is the maintained source fork of the Vercel AI SDK for Alran AI Platform and Ottili AI Platform. Preserve upstream license notices and maintain this codebase as an independent SDK, not as a wrapper around published Vercel SDK packages.

## Architecture

- packages/ai: main published package, @alran/sdk.
- packages/provider: first-party model/provider contracts, @alran/provider.
- packages/provider-utils: shared request, streaming, schema, and provider utilities, @alran/provider-utils.
- packages/gateway: gateway model routing, @alran/gateway.
- packages/*: first-party provider adapters and framework integrations, under the @alran/* scope.
- content/, examples/, skills/: docs, runnable examples, and agent guidance.

## Ottili / Alran integration

The first-party factories createOttili and createAlran are exported from @alran/sdk. Their implementation is in packages/ai/src/providers/ottili. The provider uses the fork's native LanguageModelV4 runtime and the OpenAI Chat Completions wire format.

Defaults:
- Base URL: https://ai.ottili.one/v1
- Model: ottili/werk-1.1
- Provider option namespaces: ottili and alran
- Streaming usage is requested by default.
- Remote endpoints must use HTTPS. HTTP is allowed only for loopback development.

Do not add ai or @alran/openai-compatible as a runtime dependency. Provider implementations should use the local @alran/provider and @alran/provider-utils contracts.

## Development

Requirements: Node.js 22+ and pnpm 12+.

- Install dependencies: pnpm install
- Build packages: pnpm build:packages
- Type-check core: pnpm --filter @alran/sdk type-check
- Test core: pnpm --filter @alran/sdk test:node
- Run repository checks: pnpm check

Prefer scoped package builds and tests while working on an individual provider. Before merging, verify the affected packages and the relevant workspace dependents.

## Upstream maintenance

The GitHub repository is a true fork of vercel/ai; retain the upstream Git remote. Sync changes intentionally, review conflicts, and adapt upstream changes to the Alran namespace and provider contracts. Never discard local Ottili/Alran functionality during an upstream sync.

## Licensing

The upstream Apache-2.0 LICENSE is retained. Keep copyright and attribution notices in copied or adapted files. Do not remove upstream notices or imply that the original upstream authors endorse this fork.
