import { exportChatResult, getChatResult, pauseMessageStream, sendMessageStream } from '@/api/chat-api';
import type { ChatResultData, PauseMessageResponse, SendMessageStreamParams, StreamEvent } from '@/types/message';
import type { ChatService } from './chat-service';

export class MockChatService implements ChatService {
  sendMessageStream(params: SendMessageStreamParams): AsyncGenerator<StreamEvent, void, unknown> {
    return sendMessageStream(params);
  }

  getResult(resultId: string): Promise<ChatResultData> {
    return getChatResult(resultId);
  }

  exportResult(resultId: string): Promise<void> {
    return exportChatResult(resultId);
  }

  pauseMessage(conversationId: string): Promise<PauseMessageResponse> {
    return pauseMessageStream(conversationId);
  }
}

export const mockChatService: ChatService = new MockChatService();
