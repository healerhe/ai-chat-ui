/**
 * 一句话智能制图 API 类型定义
 */

export interface SmartMapSendRequest {
  prompt: string;
}

export interface SmartMapSendResponse {
  taskId: string;
  status: 'pending';
}

export interface SmartMapConversationRecord {
  id: number;
  role: 'assistant' | 'user';
  speaker: string;
  content: string;
  time: string;
}

export interface SmartMapThinkingStep {
  id: number;
  title: string;
  detail: string;
}

export interface SmartMapPollResponse {
  taskId: string;
  status: 'pending' | 'done' | 'failed';
  conversationRecords: SmartMapConversationRecord[];
  thinkingProcess: SmartMapThinkingStep[];
}
