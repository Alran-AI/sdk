import { groq } from '@alran/groq';
import { runAgentTUI } from '@alran/tui';
import { ToolLoopAgent } from '@alran/sdk';
import { run } from '../../lib/run';

const agent = new ToolLoopAgent({
  model: groq('moonshotai/kimi-k2-instruct-0905'),
  instructions:
    'You are a helpful terminal assistant. Answer clearly and keep responses concise.',
});

run(async () => {
  await runAgentTUI({
    title: 'Groq Agent',
    agent,
  });
});
