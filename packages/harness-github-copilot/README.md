# AI SDK - GitHub Copilot Harness

The **[@alran/harness-github-copilot](https://www.npmjs.com/package/@alran/harness-github-copilot)** package runs GitHub Copilot CLI through its Agent Client Protocol server and the AI SDK harness abstraction.

-> **Note**: This package is experimental.

## Setup

```bash
npm i @alran/harness-github-copilot @alran/harness @alran/sandbox-vercel
```

## Usage

```ts
import { HarnessAgent } from '@alran/harness/agent';
import { githubCopilot } from '@alran/harness-github-copilot';
import { createVercelNetworkSandboxSession } from '@alran/sandbox-vercel';

const agent = new HarnessAgent({
  harness: githubCopilot,
});

const sandboxSession = await createVercelNetworkSandboxSession({
  runtime: 'node24',
  ports: [4000],
  template: await agent.getSandboxTemplate(),
});
const session = await agent.createSession({ sandboxSession });

try {
  const result = await agent.generate({
    session,
    prompt: 'Inspect this project and summarize its purpose.',
  });
  console.log(result.text);
} finally {
  await session.destroy();
  await sandboxSession.destroy();
}
```

See the [GitHub Copilot Harness documentation](https://ai-sdk.dev/providers/ai-sdk-harnesses/github-copilot) for more information.
