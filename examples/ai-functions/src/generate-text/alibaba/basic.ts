import { alibaba } from '@alran/alibaba';
import { generateText } from '@alran/sdk';
import { run } from '../../lib/run';

run(async () => {
  const result = await generateText({
    model: alibaba('qwen-plus'),
    prompt: 'Write a one sentence description about Seoul.',
  });

  console.log('Text:', result.text);
  console.log('\nUsage:', result.usage);
  console.log('Finish reason:', result.finishReason);
});
