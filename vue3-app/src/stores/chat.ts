import { defineStore } from 'pinia';
import type { Message, MessageAction } from '@/types/message';
import type {
    ChatConversationUpdater,
  ChatStoreActions,
  ChatStoreGetters,
  ChatStoreState,
} from '@/types/stores/chat';
import { createId, formatCurrentTime } from '@/utils/common';
import {
  DEFAULT_CONVERSATION_ID,
  DEFAULT_CONVERSATION_TITLE,
  buildConversationState,
  resolveConversationId,
} from '@/utils/chat';

export const useChatStore = defineStore<'chat', ChatStoreState, ChatStoreGetters, ChatStoreActions>(
  'chat',
  {
    state: (): ChatStoreState => ({
      conversations: {
        [DEFAULT_CONVERSATION_ID]: buildConversationState(DEFAULT_CONVERSATION_ID),
      },
      activeConversationId: DEFAULT_CONVERSATION_ID,
    }),
    getters: {
      currentConversation(state) {
        return (
          state.conversations[state.activeConversationId] ??
          buildConversationState(state.activeConversationId)
        );
      },
      messages(state): Message[] {
        const conversation = state.conversations[state.activeConversationId];
        return conversation ? conversation.messages : [];
      },
      isLoading(state): boolean {
        const conversation = state.conversations[state.activeConversationId];
        return conversation ? conversation.isLoading : false;
      },
    },
    actions: {
      ensureConversation(conversationId: string) {
        if (!this.conversations[conversationId]) {
          this.conversations[conversationId] = buildConversationState(conversationId);
        }
        return this.conversations[conversationId];
      },
      getConversation(conversationId?: string) {
        return this.ensureConversation(conversationId ?? this.activeConversationId);
      },
      patchConversation(conversationId: string, updater: ChatConversationUpdater): void {
        const current = this.ensureConversation(conversationId);
        this.conversations[conversationId] = updater(current);
      },
      setActiveConversation(conversationId: string): void {
        this.ensureConversation(conversationId);
        this.activeConversationId = conversationId;
      },
      createConversation(conversationId?: string): string {
        const nextConversationId =
          conversationId ?? `conversation-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
        this.ensureConversation(nextConversationId);
        this.activeConversationId = nextConversationId;
        return nextConversationId;
      },
      deleteConversation(conversationId: string): void {
        if (!this.conversations[conversationId]) {
          return;
        }

        const targetExisted = this.activeConversationId === conversationId;
        delete this.conversations[conversationId];

        const remainingIds = Object.keys(this.conversations);
        if (!remainingIds.length) {
          this.conversations[DEFAULT_CONVERSATION_ID] = buildConversationState(DEFAULT_CONVERSATION_ID);
          this.activeConversationId = DEFAULT_CONVERSATION_ID;
          return;
        }

        if (targetExisted) {
          this.activeConversationId = remainingIds[0];
        }
      },
      renameConversation(conversationId: string, title: string): void {
        const nextTitle = title.trim();
        if (!nextTitle) {
          return;
        }

        this.patchConversation(conversationId, (conversation) => ({
          ...conversation,
          title: nextTitle,
          updatedAt: Date.now(),
        }));
      },
      getMessages(conversationId?: string): Message[] {
        return [...this.getConversation(conversationId).messages];
      },
      setLoading(loading: boolean, conversationId?: string): void {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        this.patchConversation(targetId, (conversation) => ({
          ...conversation,
          isLoading: loading,
          updatedAt: Date.now(),
        }));
      },
      appendUserMessage(content: string, conversationId?: string): Message {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        const message: Message = {
          id: createId(),
          role: 'user',
          content,
          timestamp: formatCurrentTime(),
        };

        this.patchConversation(targetId, (conversation) => ({
          ...conversation,
          title:
            conversation.title && conversation.title !== DEFAULT_CONVERSATION_TITLE
              ? conversation.title
              : content,
          messages: [...conversation.messages, message],
          updatedAt: Date.now(),
        }));

        return message;
      },
      appendAssistantMessage(messageId: string, conversationId?: string): void {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        const conversation = this.getConversation(targetId);
        const exists = conversation.messages.some((item) => item.id === messageId);
        if (exists) {
          return;
        }

        this.patchConversation(targetId, (current) => ({
          ...current,
          messages: [
            ...current.messages,
            {
              id: messageId,
              role: 'assistant',
              content: '',
              timestamp: formatCurrentTime(),
            },
          ],
          updatedAt: Date.now(),
        }));
      },
      appendAssistantDelta(messageId: string, delta: string, conversationId?: string): void {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        this.patchConversation(targetId, (conversation) => ({
          ...conversation,
          messages: conversation.messages.map((item) =>
            item.id === messageId ? { ...item, content: `${item.content}${delta}` } : item,
          ),
          updatedAt: Date.now(),
        }));
      },
      setAssistantError(messageId: string, fallbackText: string, conversationId?: string): void {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        this.patchConversation(targetId, (conversation) => ({
          ...conversation,
          messages: conversation.messages.map((item) =>
            item.id === messageId ? { ...item, content: fallbackText } : item,
          ),
          updatedAt: Date.now(),
        }));
      },
      setMessageActions(messageId: string, actions: MessageAction[], conversationId?: string): void {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        this.patchConversation(targetId, (conversation) => ({
          ...conversation,
          messages: conversation.messages.map((item) =>
            item.id === messageId ? { ...item, actions } : item,
          ),
          updatedAt: Date.now(),
        }));
      },
      setMessageStops(messageId: string, paused: boolean, conversationId?: string): void {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        this.patchConversation(targetId, (conversation) => ({
          ...conversation,
          messages: conversation.messages.map((item) =>
            item.id === messageId ? { ...item, isPaused: paused } : item,
          ),
          updatedAt: Date.now(),
        }));
      },
      moveMessageToEnd(messageId: string, conversationId?: string): void {
        const targetId = resolveConversationId(conversationId, this.activeConversationId);
        this.patchConversation(targetId, (conversation) => {
          const target = conversation.messages.find((item) => item.id === messageId);
          if (!target) {
            return conversation;
          }

          return {
            ...conversation,
            messages: [...conversation.messages.filter((item) => item.id !== messageId), target],
            updatedAt: Date.now(),
          };
        });
      },
    },
  },
);
