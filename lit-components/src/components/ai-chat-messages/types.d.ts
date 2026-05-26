import type { MessageAction } from '../ai-chat-actions/types';

export type ChatRole = 'user' | 'assistant';

export interface MarkdownState {
  output: string[];
  paragraphBuffer: string[];
  codeBuffer: string[] | null;
  listType: 'ul' | 'ol' | null;
  listItems: string[];
}

export interface JumpToBottomChangeDetail {
  showJumpToBottom: boolean;
}

export interface MessageActionClickDetail {
  messageId: string;
  action: MessageAction;
}

export interface ContinuePausedMessageDetail {
  messageId: string;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp?: string | number;
  actions?: MessageAction[];
  isPaused?: boolean;
}