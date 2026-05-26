/**
 * API 事件数据格式
 *  sequence_number: 事件序号
    object: 对象类型，通常为 "response"
    status: 状态
        created: 已创建
        in_progress: 处理中
        completed: 已完成
        failed: 失败
    output: 输出内容（处理中和完成时包含）
        role: 角色，通常为 "assistant"
        content: 内容数组
            type: 内容类型
            text: 文本内容
    error: 错误信息（失败时包含）
    session_id: 会话 ID
    usage: 令牌使用统计（完成时包含）
 */
export interface SendMessageResponse {
  status?: 'created' | 'in_progress' | 'completed' | 'failed'
  sequence_number?: number
  object?: string
  session_id?: string
  output?: Array<{
    role: string
    content?: Array<{
      type: string
      text?: string
      image?: string
    }>
  }>
  metadata?: Record<string, any>
  error?: {
    message: string
    code?: string
  }
  type?: string
  text?: string
}

/**
 * API 事件数据格式
 * input（必需）：消息数组
        role: 角色，通常为 "user"
        content: 内容数组
            type: 内容类型，通常为 "text"
            text: 实际的文本内容
    session_id（可选）：会话 ID，用于维持上下文连续性
    user_id（可选）：用户 ID，用于标识不同的用户
    channel（推荐）：频道名称，建议设置为 "console"
 */
export interface SendMessageRequest {
  input: {
    role: 'user' | 'assistant' | 'system'
    content: {
      type: string
      text: string
    }[]
  }[]
  session_id?: string
  user_id?: string
  channel: 'console'
}

export interface SendChatMessagePayload {
  message: string
  session_id?: string
  user_id?: string
  authToken?: string
  agent_id?: string
}

export interface SendChatMessageOptions {
  onEvent?: (event: SendMessageResponse) => void
  onComplete?: (event: SendMessageResponse, error: Error | null) => void
  onAbortController?: (controller: AbortController) => void
  signal?: AbortSignal
}
