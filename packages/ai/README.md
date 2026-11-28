# Ottili AI SDK

The independent Alran/Ottili fork of the TypeScript AI SDK. The SDK core, model abstractions, streaming runtime, tool execution, multimodal handling, and provider architecture live in this repository and are maintained here.

The original Vercel AI SDK is the upstream source project. This repository is a source fork, not a wrapper around its published ai package and not a wrapper around @alran/openai-compatible.

## Install

    npm install @alran/sdk zod

## Ottili quick start

    import { createOttili, generateText } from '@alran/sdk';

    const ottili = createOttili({
      apiKey: process.env.OTTILI_API_KEY!,
    });

    const result = await generateText({
      model: ottili(),
      prompt: 'Explain what an AI agent is in two sentences.',
    });

    console.log(result.text);

The default endpoint is https://ai.ottili.one/v1 and the default model is ottili/werk-1.1. Select another platform model by passing its id to the provider:

    const model = ottili('ottili/auto');

## Alran

    import { createAlran, generateText } from '@alran/sdk';

    const alran = createAlran({
      apiKey: process.env.ALRAN_API_KEY!,
    });

    const result = await generateText({
      model: alran(),
      prompt: 'Write a concise release note.',
      providerOptions: {
        alran: { reasoningEffort: 'high' },
      },
    });

The Ottili provider uses the ottili provider-options namespace. Both providers use the native model runtime in this fork; neither imports the published Vercel ai package nor the published @alran/openai-compatible package.

## Development

Requirements: Node.js 22+ and pnpm 12+.

    pnpm install
    pnpm --filter @alran/sdk type-check
    pnpm --filter @alran/sdk test:node

The monorepo contains the core SDK, provider contracts and utilities, model providers, framework integrations, examples, and documentation.

## Upstream and licensing

This repository is forked from vercel/ai. The upstream Apache-2.0 license and required notices are retained. See UPSTREAM.md for the source baseline, fork policy, and upstream synchronization process.

This is an independent community fork maintained by Alran AI. It is not affiliated with or endorsed by Vercel.
