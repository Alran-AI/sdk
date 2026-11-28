# Upstream lineage and fork policy

This repository is a source fork of https://github.com/vercel/ai.

The initial fork baseline is the upstream main branch that was current when this fork was created on 2026-11-28. The upstream Git remote is named upstream; origin points to Alran-AI/sdk.

The upstream source is distributed under Apache License 2.0. The original LICENSE file is retained. Copyright, attribution, and license notices in upstream-derived files must remain intact. Modifications made by Alran are maintained in this fork.

## Fork-specific changes

- The main SDK package is published as @alran/sdk.
- First-party packages use the @alran/* namespace.
- The core package exports native createOttili and createAlran model providers.
- The provider implementation uses this fork's model/provider runtime and shared request/streaming utilities.
- The SDK does not wrap or depend on the published ai or @alran/openai-compatible packages.

## Synchronization

1. Fetch upstream/main.
2. Review upstream release notes and breaking changes.
3. Merge or rebase in a dedicated update branch.
4. Resolve namespace, package metadata, and API differences.
5. Run affected package tests and type checks, then the full CI workflow.
6. Keep Alran-specific changes and all upstream license notices.

This project is maintained independently by Alran AI and is not affiliated with or endorsed by Vercel.
