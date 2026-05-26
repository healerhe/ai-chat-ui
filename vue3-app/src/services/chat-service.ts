import type {
  ChatResultData,
  Message,
  PauseMessageResponse,
  SendMessageStreamParams,
  StreamEvent,
} from '@/types/message';

export interface ChatService {
  sendMessageStream(params: SendMessageStreamParams): AsyncGenerator<StreamEvent, void, unknown>;
  getResult(resultId: string): Promise<ChatResultData>;
  exportResult(resultId: string): Promise<void>;
  pauseMessage(conversationId: string): Promise<PauseMessageResponse>;
}

export type ChatHistory = Message[];
