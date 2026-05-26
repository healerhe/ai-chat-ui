import type { ChatConversationState, Message } from '@/types/message';
import { createId, formatCurrentTime } from '@/utils/common';

export const DEFAULT_CONVERSATION_ID = 'conversation-default';
export const DEFAULT_CONVERSATION_TITLE = '新建会话';

export const createWelcomeMessage = (): Message => ({
  id: createId(),
  role: 'assistant',
  content: '你好，我是 AI 助手。你可以直接让我一句话智能制图，例如“我想要生成一副带有黄河的中国地图”。',
  timestamp: formatCurrentTime(),
});

export const buildConversationState = (id: string): ChatConversationState => ({
  id,
  title: DEFAULT_CONVERSATION_TITLE,
  messages: [createWelcomeMessage()],
  isLoading: false,
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

export const resolveConversationId = (
  conversationId: string | undefined,
  activeConversationId: string,
): string => conversationId ?? activeConversationId;