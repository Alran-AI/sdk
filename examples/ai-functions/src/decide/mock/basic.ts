import { experimental_decide } from '@alran/sdk';
import { Experimental_DecisionMockModelV4 } from '@alran/sdk/test';
import { run } from '../../lib/run';

run(async () => {
  const result = await experimental_decide({
    model: new Experimental_DecisionMockModelV4({
      doDecide: async () => ({
        answers: { requestsRefund: { type: 'boolean', probability: 0.95 } },
        warnings: [],
      }),
    }),
    state: 'I was charged twice. Please refund the duplicate.',
    questions: {
      requestsRefund: {
        type: 'boolean',
        instructions: 'Is the customer requesting a refund?',
      },
    },
  });

  console.log(result.answers);
});
