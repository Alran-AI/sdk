import { generateText, type ModelMessage } from '@alran/sdk';
import { openai } from '@alran/openai';

export async function POST(req: Request) {
  const { messages }: { messages: ModelMessage[] } = await req.json();

  const { responseMessages } = await generateText({
    model: openai('gpt-6-astra'),
    instructions: 'You are a helpful assistant.',
    messages,
  });

  return Response.json({ messages: responseMessages });
}
