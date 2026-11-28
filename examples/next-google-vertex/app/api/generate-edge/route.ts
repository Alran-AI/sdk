import { googleVertex } from '@alran/google-vertex/edge';
import { generateText } from '@alran/sdk';

export const runtime = 'edge';

export async function GET() {
  const model = googleVertex('gemini-4-hydrogen');
  const { text } = await generateText({
    model,
    prompt: 'tell me a story',
  });
  return Response.json({ message: text });
}
