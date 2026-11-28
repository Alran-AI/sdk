# AI SDK - Deep Agents Harness

A [HarnessV1](../harness) adapter that runs [Deep Agents](https://github.com/langchain-ai/deepagentsjs)
(LangChain's LangGraph-based agent harness) as a coding-agent runtime inside an
AI SDK sandbox.

-> **Note**: This package is experimental.

## Setup

```bash
npm i @alran/harness-deepagents @alran/harness @alran/sandbox-vercel
```

## Usage

```ts
import { HarnessAgent } from '@alran/harness/agent';
import { deepAgents } from '@alran/harness-deepagents';
import { createVercelNetworkSandboxSession } from '@alran/sandbox-vercel';

const agent = new HarnessAgent({
  harness: deepAgents,
});
const sandboxSession = await createVercelNetworkSandboxSession({
  runtime: 'node24',
  ports: [4000],
  template: await agent.getSandboxTemplate(),
});
const session = await agent.createSession({ sandboxSession });
try {
  console.log(
    (await agent.generate({ session, prompt: 'Inspect this project.' })).text,
  );
} finally {
  await session.destroy();
  await sandboxSession.destroy();
}
```

See the [Deep Agents Harness documentation](https://ai-sdk.dev/providers/ai-sdk-harnesses/deepagents) for more information.
