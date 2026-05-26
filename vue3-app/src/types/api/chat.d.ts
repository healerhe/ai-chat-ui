/**
 * 后端对话与制图 API 类型定义
 */

export type PaperSize = 'A1' | 'A2' | 'A3' | 'A4'
export type PaperOrientation = 'LANDSCAPE' | 'PORTRAIT'
export type ChatResponseType = 'text' | 'confirm_card'
export type MappingTaskStatus = 'pending' | 'processing' | 'done' | 'failed'

export interface ChatRequest {
  conversationId?: string | null
  message: string
}

export interface ConfirmCard {
  confirmToken: string
  placeName: string
  mapTemplate: string
  layoutTemplate: string
  paperSize: PaperSize
  paperOrientation: PaperOrientation
}

export interface ChatResponse {
  conversationId: string
  message: string
  type: ChatResponseType
  confirmCard: ConfirmCard | null
}

export interface MappingStartRequest {
  conversationId: string
  confirmToken: string
  placeName: string
  mapTemplate: string
  layoutTemplate: string
  paperSize?: PaperSize
  paperOrientation?: PaperOrientation
}

export interface MappingStartResponse {
  taskId: number
  status: MappingTaskStatus
}

export interface MappingStatusResponse {
  taskId: number
  status: MappingTaskStatus
  pngUrl: string | null
  error: string | null
}

export interface ChatHistoryItem {
  id: number
  conversationId: string
  turnIndex: number
  role: 'user' | 'assistant' | 'tool'
  content: string
  toolName: string | null
  createdAt: string
}

export interface ChatHistoryResponse {
  conversationId: string
  messages: ChatHistoryItem[]
}
