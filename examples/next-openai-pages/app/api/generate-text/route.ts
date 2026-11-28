import { generateText } from '@alran/sdk';
import { openai } from '@alran/openai';

export async function POST(req: Request) {
  const { prompt }: { prompt: string } = await req.json();

  const { text } = await generateText({
    model: openai('gpt-6-astra'),
    instructions: 'You are a helpful assistant.',
    prompt,
  });

  return Response.json({ text });
}
