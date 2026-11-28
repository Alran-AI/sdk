import {
  HarnessAgent,
  createFileReporter,
  createTraceTreeReporter,
} from '@alran/harness/agent';
import { fx } from '@alran/harness-fx';
import { getUserNameTool } from '@/lib/tools/get-user-name-tool';
import { isStepCount } from '@alran/sdk';

export const fxSteppedWorkflowAgent = new HarnessAgent({
  harness: fx,
  tools: { getUserName: getUserNameTool },
  stopWhen: isStepCount(1),
  debug: { enabled: true },
  telemetry: {
    integrations: [
      createTraceTreeReporter(),
      createFileReporter({
        dir: '.harness-observability/fx/workflow-stepped',
      }),
    ],
  },
});
