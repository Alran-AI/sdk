# AI SDK - Workflow Harness

Run an AI SDK `HarnessAgent` (Claude Code, Codex, Pi) as a **durable workflow**
using the [Workflow DevKit](https://www.npmjs.com/package/workflow). A turn can
be divided into time slices or semantic agent steps.

## Setup

```bash
npm i ai @alran/workflow-harness workflow @alran/harness @alran/harness-claude-code @alran/sandbox-vercel zod
```

## Usage

```ts
import {
  runHarnessAgentStep,
  type HarnessWorkflowState,
} from '@alran/workflow-harness';

export async function agentStep(
  state: HarnessWorkflowState,
): Promise<HarnessWorkflowState> {
  'use step';

  const { HarnessAgent } = await import('@alran/harness/agent');
  const { claudeCode } = await import('@alran/harness-claude-code');
  const { isStepCount } = await import('@alran/sdk');
  const {
    createVercelNetworkSandboxSession,
    resumeVercelNetworkSandboxSession,
  } = await import('@alran/sandbox-vercel');
  const steppedAgent = new HarnessAgent({
    harness: claudeCode,
    stopWhen: isStepCount(1),
  });
  const sandboxId = `harness-${state.sessionId}`;
  const sandboxSession =
    state.resumeFrom == null && state.continueFrom == null
      ? await createVercelNetworkSandboxSession({
          sandboxId,
          runtime: 'node24',
          ports: [4000],
          template: await steppedAgent.getSandboxTemplate(),
        })
      : await resumeVercelNetworkSandboxSession({ sandboxId });

  return runHarnessAgentStep({ agent: steppedAgent, state, sandboxSession });
}
```

See the [Workflow Utilities documentation](https://ai-sdk.dev/docs/ai-sdk-harnesses/workflow-utilities) for more information.
