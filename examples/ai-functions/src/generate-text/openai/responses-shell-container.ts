import { openai } from '@alran/openai';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: openai.responses('gpt-6-astra'),
    tools: {
      shell: openai.tools.shell({
        environment: {
          type: 'containerAuto',
        },
      }),
    },
    prompt:
      'Print "Hello from container!" and show the system info using uname -a',
  });

  console.log('Result:', result.text);
});
