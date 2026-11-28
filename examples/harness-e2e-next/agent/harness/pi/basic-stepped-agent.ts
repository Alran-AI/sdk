import {
  HarnessAgent,
  createFileReporter,
  createTraceTreeReporter,
} from '@alran/harness/agent';
import { pi } from '@alran/harness-pi';
import { getUserNameTool } from '@/lib/tools/get-user-name-tool';
import { isStepCount } from '@alran/sdk';

export const piSteppedWorkflowAgent = new HarnessAgent({
  harness: pi,
  tools: { getUserName: getUserNameTool },
  stopWhen: isStepCount(1),
  debug: { enabled: true },
  telemetry: {
    integrations: [
      createTraceTreeReporter(),
      createFileReporter({
        dir: '.harness-observability/pi/workflow-stepped',
      }),
    ],
  },
});
