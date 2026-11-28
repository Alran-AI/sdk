import { openai } from '@alran/openai';
import { ToolLoopAgent } from '@alran/sdk';
import { run } from '../../lib/run';

const agent = new ToolLoopAgent({
  model: openai('gpt-6-astra'),
  instructions: 'You are a helpful assistant.',
  allowSystemInMessages: true,
});

run(async () => {
  const result = await agent.generate({
    messages: [
      { role: 'system', content: '[System notice: User timezone is PST]' },
      { role: 'user', content: 'What time is it?' },
    ],
  });

  console.log(result.text);
});
