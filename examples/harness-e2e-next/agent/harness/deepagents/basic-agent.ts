import {
  createFileReporter,
  createTraceTreeReporter,
  HarnessAgent,
} from '@alran/harness/agent';
import { deepAgents } from '@alran/harness-deepagents';
import { getUserNameTool } from '@/lib/tools/get-user-name-tool';
import type { InferUITools, UIMessage } from '@alran/sdk';

export const deepAgentsHarnessAgent = new HarnessAgent({
  harness: deepAgents,
  tools: { getUserName: getUserNameTool },
  debug: { enabled: true },
  telemetry: {
    integrations: [
      createTraceTreeReporter(),
      createFileReporter({ dir: '.harness-observability/deepagents/basic' }),
    ],
  },
});

// Derived from `agent.tools` (not InferAgentUIMessage) — see Codex/OpenCode basic agents.
export type DeepAgentsHarnessAgentMessage = UIMessage<
  unknown,
  never,
  InferUITools<typeof deepAgentsHarnessAgent.tools>
>;
