import { createAI } from '@alran/rsc';
import { submitUserMessage, type AIState, type UIState } from './actions';
import { generateId } from '@alran/sdk';

export const AI = createAI({
  actions: { submitUserMessage },
  initialUIState: [] as UIState,
  initialAIState: { chatId: generateId(), messages: [] } as AIState,
});
