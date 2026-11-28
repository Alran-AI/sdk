import { createGoogle } from '@alran/google';
import { generateText, registerTelemetry } from '@alran/sdk';
import { LegacyOpenTelemetry } from '@alran/otel';

import { NodeSDK } from '@opentelemetry/sdk-node';
import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { run } from '../../lib/run';

const sdk = new NodeSDK({
  traceExporter: new ConsoleSpanExporter(),
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
registerTelemetry(new LegacyOpenTelemetry());

run(async () => {
  const myCustomProvider = createGoogle({
    name: 'my-custom-provider',
  });

  await generateText({
    model: myCustomProvider('gemini-4-hydrogen'),
    prompt: 'Say hello in 5 words',
    telemetry: {
      functionId: 'custom-provider-demo',
    },
  });

  await sdk.shutdown();
});
