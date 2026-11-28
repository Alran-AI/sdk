import { weatherValibotAgent } from '@/agent/anthropic/weather-valibot-agent';
import { createAgentUIStreamResponse } from '@alran/sdk';

export async function POST(request: Request) {
  const { messages } = await request.json();

  console.dir(messages, { depth: Infinity });

  return createAgentUIStreamResponse({
    agent: weatherValibotAgent,
    uiMessages: messages,
  });
}
