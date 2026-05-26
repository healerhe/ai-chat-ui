import { http } from '@/utils'
import type {
  ChatHistoryResponse,
  ChatHistoryItem,
  ChatRequest,
  ChatResponse,
  MappingStartRequest,
  MappingStartResponse,
  MappingStatusResponse,
} from '../types/api/chat'

export async function sendChatMessage(payload: ChatRequest): Promise<ChatResponse> {
  const response = await http.post<ChatResponse>('/chat', payload)
  return response.data
}

export async function getChatHistory(conversationId: string): Promise<ChatHistoryItem[]> {
  const response = await http.get<ChatHistoryResponse>(
    `/chat/${conversationId}/history`
  )
  return response.data.messages
}

export async function startMappingTask(payload: MappingStartRequest): Promise<MappingStartResponse> {
  const response = await http.post<MappingStartResponse>(
    '/mapping/start',
    payload
  )
  return response.data
}

export async function getMappingTaskStatus(taskId: number): Promise<MappingStatusResponse> {
  const response = await http.get<MappingStatusResponse>(
    `/mapping/${taskId}`
  )
  return response.data
}