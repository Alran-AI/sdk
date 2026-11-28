import {
  HarnessAgent,
  createFileReporter,
  createTraceTreeReporter,
} from '@alran/harness/agent';
import { codex } from '@alran/harness-codex';
import { getUserNameTool } from '@/lib/tools/get-user-name-tool';
import { isStepCount } from '@alran/sdk';

export const codexSteppedWorkflowAgent = new HarnessAgent({
  harness: codex,
  tools: { getUserName: getUserNameTool },
  stopWhen: isStepCount(1),
  debug: { enabled: true },
  telemetry: {
    integrations: [
      createTraceTreeReporter(),
      createFileReporter({
        dir: '.harness-observability/codex/workflow-stepped',
      }),
    ],
  },
});
