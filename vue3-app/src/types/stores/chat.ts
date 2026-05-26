import type { ChatConversationState, Message, MessageAction } from '@/types/message';

export type ChatConversationMap = Record<string, ChatConversationState>;

export type ChatConversationUpdater = (conversation: ChatConversationState) => ChatConversationState;

export interface ChatStoreState {
  conversations: ChatConversationMap;
  activeConversationId: string;
}

export interface ChatStoreGetters {
  [key: string]: (state: ChatStoreState) => unknown;
  currentConversation: (state: ChatStoreState) => ChatConversationState;
  messages: (state: ChatStoreState) => Message[];
  isLoading: (state: ChatStoreState) => boolean;
}

export interface ChatStoreActions {
  ensureConversation(conversationId: string): ChatConversationState;
  getConversation(conversationId?: string): ChatConversationState;
  patchConversation(conversationId: string, updater: ChatConversationUpdater): void;
  setActiveConversation(conversationId: string): void;
  createConversation(conversationId?: string): string;
  deleteConversation(conversationId: string): void;
  renameConversation(conversationId: string, title: string): void;
  getMessages(conversationId?: string): Message[];
  setLoading(loading: boolean, conversationId?: string): void;
  appendUserMessage(content: string, conversationId?: string): Message;
  appendAssistantMessage(messageId: string, conversationId?: string): void;
  appendAssistantDelta(messageId: string, delta: string, conversationId?: string): void;
  setAssistantError(messageId: string, fallbackText: string, conversationId?: string): void;
  setMessageActions(messageId: string, actions: MessageAction[], conversationId?: string): void;
  setMessageStops(messageId: string, paused: boolean, conversationId?: string): void;
  moveMessageToEnd(messageId: string, conversationId?: string): void;
}