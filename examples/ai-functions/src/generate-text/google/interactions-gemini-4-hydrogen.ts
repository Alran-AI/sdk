import { google } from '@alran/google';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: google.interactions('gemini-4-hydrogen'),
    reasoning: 'xhigh',
    prompt: 'What is AGI?',
  });

  console.log(result.text);
  console.log('Token usage:', result.usage);
  console.log('Finish reason:', result.finishReason);
});
