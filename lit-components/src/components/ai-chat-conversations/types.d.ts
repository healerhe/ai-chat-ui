import { ChatMessage } from "../ai-chat-messages";

export interface ChatConversation {
  id: string;
  title: string;
  updatedAt: number;
  messages?: ChatMessage[];
  [key: string]: any;
}

export interface ChatConversationGroup {
  label: string;
  conversations: ChatConversation[];
}

export interface SwitchConversationDetail {
  conversationId: string;
}

export interface DeleteConversationDetail {
  conversationId: string;
}

export interface RenameConversationDetail {
  conversationId: string;
  title: string;
}
