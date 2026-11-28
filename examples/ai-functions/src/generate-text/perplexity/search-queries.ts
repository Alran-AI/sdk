import { perplexity } from '@alran/perplexity';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: perplexity('low'),
    prompt: 'What are the best running shoe brands in Denmark right now?',
  });

  const metadata = result.finalStep.providerMetadata?.perplexity;

  console.log(result.text);
  console.log();
  console.log('Search count:', metadata?.usage);
  console.log('Search queries:', metadata?.searchQueries);
});
