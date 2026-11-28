import { bedrockAnthropic } from '@alran/amazon-bedrock/anthropic';
import { generateText, tool } from '@alran/sdk';
import { z } from 'zod';
import { run } from '../../lib/run';
import { print } from '../../lib/print';

run(async () => {
  const result = await generateText({
    model: bedrockAnthropic('us.anthropic.claude-sonnet-5-5'),
    tools: {
      updateIssueList: tool({
        inputSchema: z.object({}),
      }),
    },
    prompt: 'Update the issue list',
  });

  print('Content:', result.content);
});
