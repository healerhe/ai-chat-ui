import type {
  ChatMessage as LitChatMessage,
  ChatResultData as LitChatResultData,
  ChatRole as LitChatRole,
  MessageAction as LitMessageAction,
  MessageActionType as LitMessageActionType,
  ResultContentItem as LitResultContentItem,
  ResultContentType as LitResultContentType,
  ChatConversation as LitChatConversation,
} from 'lit-components';

export type MessageRole = LitChatRole;

export type MessageActionType = LitMessageActionType;

export type MessageAction = LitMessageAction;

export type ResultContentType = LitResultContentType;

export type ResultContentItem = LitResultContentItem;

export type ChatResultData = LitChatResultData;

export type Message = LitChatMessage;

export type ChatConversation = LitChatConversation;

export interface ChatConversationState extends ChatConversation {
  messages: Message[];
  isLoading: boolean;
  createdAt: number;
}

export interface SendMessageStreamParams {
  message: string;
  history: Message[];
  shouldStop?: () => boolean;
  continueMessageId?: string;
}

export interface SendMessageDetail {
  message: string;
}

export interface ActiveStreamState {
  conversationId: string;
  stopped: boolean;
  assistantMessageId: string | null;
}

export interface MessageActionClickDetail {
  messageId: string;
  action: MessageAction;
}

export interface ContinuePausedMessageDetail {
  conversationId: string;
  messageId: string;
}

export interface PauseMessageResponse {
  paused: true;
  conversationId: string;
  timestamp: string;
}

export type StreamEventType = 'message-start' | 'message-delta' | 'message-end';

export interface MessageStartEvent {
  type: 'message-start';
  messageId: string;
}

export interface MessageDeltaEvent {
  type: 'message-delta';
  messageId: string;
  delta: string;
}

export interface MessageEndEvent {
  type: 'message-end';
  messageId: string;
  actions?: MessageAction[];
}

export type StreamEvent = MessageStartEvent | MessageDeltaEvent | MessageEndEvent;

export interface MockReply {
  content: string
  actions?: MessageAction[]
}

export interface PendingContinuation {
  remainingContent: string
  actions?: MessageAction[]
}