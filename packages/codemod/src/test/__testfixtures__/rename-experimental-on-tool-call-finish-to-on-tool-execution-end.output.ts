import { generateText } from '@alran/sdk';

declare const model: any;
declare const tools: any;

await generateText({
  model,
  tools,
  prompt: 'Hello',
  onToolExecutionEnd(event) {
    console.log(event.toolCall.toolName);
  },
});
