import { openai } from '@alran/openai';
import { generateText, isStepCount } from '@alran/sdk';
import { executeShellCommand } from '../../lib/shell-executor';
import { run } from '../../lib/run';

run(async () => {
  const result1 = await generateText({
    model: openai.responses('gpt-6-astra'),
    tools: {
      shell: openai.tools.shell({
        execute: async ({ action }) => {
          const outputs = await Promise.all(
            action.commands.map(command =>
              executeShellCommand(command, action.timeoutMs),
            ),
          );
          return { output: outputs };
        },
      }),
    },
    prompt: 'Run uname -a',
    stopWhen: isStepCount(5),
  });

  console.log('Turn 1:', result1.text);

  const result2 = await generateText({
    model: openai.responses('gpt-6-astra'),
    tools: {
      shell: openai.tools.shell({
        execute: async ({ action }) => {
          const outputs = await Promise.all(
            action.commands.map(command =>
              executeShellCommand(command, action.timeoutMs),
            ),
          );
          return { output: outputs };
        },
      }),
    },
    messages: [
      { role: 'user', content: 'Run uname -a' },
      ...result1.responseMessages,
      { role: 'user', content: 'What architecture do you run in?' },
    ],
    stopWhen: isStepCount(5),
  });

  console.log('Turn 2:', result2.text);
});
