import type {
  SendChatMessageOptions,
  SendChatMessagePayload,
  SendMessageResponse
} from '@/types/api/qwen-api'
import type { ChatConversation } from '@/types/message'
import { get, requestStream } from '@/utils/request'

function createHeaders(payload: SendChatMessagePayload): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Agent-Id': payload.agent_id ?? 'default'
  }

  if (payload.authToken) {
    headers.Authorization = `Bearer ${payload.authToken}`
  }

  return headers
}

function parseSseLine(line: string): SendMessageResponse | null {
  const trimmedLine = line.trim()
  const SSE_PREFIX = 'data: '

  if (!trimmedLine.startsWith(SSE_PREFIX)) {
    return null
  }

  const raw = trimmedLine.slice(SSE_PREFIX.length).trim()
  if (!raw || raw === '[DONE]') {
    return null
  }

  try {
    return JSON.parse(raw) as SendMessageResponse
  } catch {
    return null
  }
}

function parseSsePayload(payload: string): SendMessageResponse[] {
  const lines = payload.split('\n')
  const events: SendMessageResponse[] = []

  for (const line of lines) {
    const eventData = parseSseLine(line)
    if (eventData) {
      events.push(eventData)
    }
  }

  if (events.length) {
    return events
  }

  try {
    const parsed = JSON.parse(payload) as SendMessageResponse
    return [parsed]
  } catch {
    return []
  }
}

function consumeSseChunk(chunk: string, carry: string): { events: SendMessageResponse[]; carry: string } {
  const merged = `${carry}${chunk}`
  const lines = merged.split('\n')
  const nextCarry = lines.pop() ?? ''
  const events: SendMessageResponse[] = []

  for (const line of lines) {
    const eventData = parseSseLine(line)
    if (eventData) {
      events.push(eventData)
    }
  }

  return {
    events,
    carry: nextCarry
  }
}

export async function sendChatMessage(
  payload: SendChatMessagePayload,
  options: SendChatMessageOptions = {}
): Promise<SendMessageResponse> {
  const headers = createHeaders(payload)

  const handleChunk = (eventData: SendMessageResponse): void => {
    options.onEvent?.(eventData)
  }

  const handleComplete = (eventData: SendMessageResponse | undefined, err: Error | null): void => {
    options.onComplete?.(eventData ?? {}, err)
  }

  const latestEvent = await requestStream<SendMessageResponse>('/console/chat', {
      method: 'POST',
      headers,
      signal: options.signal,
      timeout: 0,
      onAbortController: options.onAbortController,
      onChunk: handleChunk,
      onComplete: handleComplete,
      parseChunk: consumeSseChunk,
      parseTail: parseSsePayload,
      data: {
        input: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: payload.message
              }
            ]
          }
        ],
        session_id: payload.session_id,
        user_id: payload.user_id ?? 'js-user',
        channel: 'console'
      }
    })

  return latestEvent ?? {}
}

export async function getHistoryConversations(): Promise<ChatConversation[]> {
  return await get<ChatConversation[]>('/console/conversations')
}

export async function getConversationById(id: string): Promise<ChatConversation> {
  return await get<ChatConversation>(`/console/conversations/${id}`)
}
