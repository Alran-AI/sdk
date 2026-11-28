import type { GoogleLanguageModelOptions } from '@alran/google';
import { googleVertex } from '@alran/google-vertex';
import { streamText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = streamText({
    model: googleVertex('gemini-4-hydrogen'),
    prompt:
      "Describe the most unusual or striking architectural feature you've ever seen in a building or structure.",
    reasoning: 'medium',
    providerOptions: {
      google: {
        thinkingConfig: {
          includeThoughts: true,
        },
      } satisfies GoogleLanguageModelOptions,
    },
  });

  for await (const part of result.stream) {
    if (part.type === 'reasoning-delta') {
      process.stdout.write('\x1b[34m' + part.text + '\x1b[0m');
    } else if (part.type === 'text-delta') {
      process.stdout.write(part.text);
    }
  }

  console.log();
  console.log('Warnings:', await result.warnings);

  console.log();
  console.log('Token usage:', await result.usage);
  console.log('Finish reason:', await result.finishReason);
});
