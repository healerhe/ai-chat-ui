import { computed, ref, type Ref } from 'vue'
import { getConversationById, getHistoryConversations, sendChatMessage } from '@/api/qwen-api'
import type { SendChatMessagePayload, SendMessageResponse } from '@/types/api/qwen-api'
import type { ChatConversation, Message } from '@/types/message'

export type QwenAgentStatus = 'idle' | 'streaming' | 'stopped' | 'success' | 'error'

export interface UseQwenAgentConfig {
  sessionId?: string | null
  userId?: string
  agentId?: string
  authToken?: string
}

export interface UseQwenAgentReturn {
  status: Ref<QwenAgentStatus>
  messages: Ref<Message[]>
  error: Ref<string>
  historyConversations: Ref<ChatConversation[]>
  currentSessionId: Ref<string | null>
  sendMessage: (message: string) => Promise<void>
  stop: () => void
  regenerate: () => Promise<void>
  resumeStream: () => Promise<void>
  loadHistoryConversations: () => Promise<void>
  setSessionId: (sessionId: string | null) => void
  clearMessages: () => void
  loadConversationById: (id: string) => Promise<ChatConversation>
}

interface SendInternalOptions {
  appendUserMessage: boolean
  reuseLastAssistantMessage: boolean
}

const DEFAULT_USER_ID = 'vue3-user'
const DEFAULT_AGENT_ID = 'default'

const createMessageId = (prefix: 'user' | 'assistant'): string =>
  `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`

const nowIso = (): string => new Date().toISOString()

const getLastMessage = (messages: Message[]): Message | undefined => messages[messages.length - 1]

const isAbortError = (err: unknown): boolean => {
  if (err instanceof DOMException) {
    return err.name === 'AbortError'
  }

  if (err instanceof Error) {
    return err.name === 'CanceledError' || err.name === 'AbortError'
  }

  return false
}

const extractAssistantText = (eventData: SendMessageResponse): string => {
  let text = ''

  if (eventData.type === 'text' && eventData.text) {
    text += eventData.text
    return text
  }

  for (const item of eventData.output ?? []) {
    if (item.role !== 'assistant') {
      continue
    }
    for (const content of item.content ?? []) {
      if (content.type === 'text' && content.text) {
        text += content.text
      }
    }
  }

  return text
}

const mergeAssistantText = (previous: string, incoming: string): string => {
  if (!incoming) {
    return previous
  }

  if (!previous) {
    return incoming
  }

  if (incoming.startsWith(previous)) {
    return incoming
  }

  return `${previous}${incoming}`
}

export function useQwenAgent(config: UseQwenAgentConfig = {}): UseQwenAgentReturn {
  const status = ref<QwenAgentStatus>('idle')
  const messages = ref<Message[]>([])
  const error = ref('')
  const historyConversations = ref<ChatConversation[]>([])
  const currentSessionId = ref<string | null>(config.sessionId ?? null)

  const userId = computed(() => config.userId ?? DEFAULT_USER_ID)
  const agentId = computed(() => config.agentId ?? DEFAULT_AGENT_ID)
  const authToken = computed(() => config.authToken)

  const abortController = ref<AbortController | null>(null)
  const lastUserInput = ref('')

  const setSessionId = (sessionId: string | null): void => {
    currentSessionId.value = sessionId?.trim() ? sessionId : null
  }

  const clearMessages = (): void => {
    messages.value = []
  }

  const loadHistoryConversations = async (): Promise<void> => {
    historyConversations.value = await getHistoryConversations()
  }

  const loadConversationById = async (id: string): Promise<ChatConversation> => {
    const conversation = await getConversationById(id)
    return conversation
  }

  const stop = (): void => {
    if (status.value !== 'streaming') {
      return
    }

    abortController.value?.abort()
    abortController.value = null
    status.value = 'stopped'
  }

  const ensureAssistantMessage = (reuseLastAssistantMessage: boolean): string => {
    const lastMessage = getLastMessage(messages.value)
    if (reuseLastAssistantMessage && lastMessage?.role === 'assistant') {
      return lastMessage.id
    }

    const assistantId = createMessageId('assistant')
    messages.value = [
      ...messages.value,
      {
        id: assistantId,
        role: 'assistant',
        content: '',
        timestamp: nowIso()
      }
    ]

    return assistantId
  }

  const updateAssistantMessage = (assistantId: string, nextText: string): void => {
    messages.value = messages.value.map(item => {
      if (item.id !== assistantId) {
        return item
      }

      return {
        ...item,
        content: nextText,
        timestamp: nowIso()
      }
    })
  }

  const sendInternal = async (message: string, options: SendInternalOptions): Promise<void> => {
    const text = message.trim()
    if (!text) {
      return
    }

    if (status.value === 'streaming') {
      return
    }

    error.value = ''
    status.value = 'streaming'
    lastUserInput.value = text

    if (options.appendUserMessage) {
      messages.value = [
        ...messages.value,
        {
          id: createMessageId('user'),
          role: 'user',
          content: text,
          timestamp: nowIso()
        }
      ]
    }

    const assistantId = ensureAssistantMessage(options.reuseLastAssistantMessage)
    const existingAssistantContent =
      messages.value.find(item => item.id === assistantId && item.role === 'assistant')?.content ??
      ''

    let assistantText = existingAssistantContent
    abortController.value = null

    const payload: SendChatMessagePayload = {
      message: text,
      session_id: currentSessionId.value ?? undefined,
      user_id: userId.value,
      agent_id: agentId.value,
      authToken: authToken.value
    }

    try {
      const latestEvent = await sendChatMessage(payload, {
        onAbortController: controller => {
          abortController.value = controller
        },
        onEvent: eventData => {
          if (eventData.error?.message) {
            error.value = eventData.error.message
          }

          const incomingText = extractAssistantText(eventData)

          if (!incomingText) {
            return
          }

          assistantText = mergeAssistantText(assistantText, incomingText)
          updateAssistantMessage(assistantId, assistantText)
        }
      })

      if (latestEvent.session_id) {
        setSessionId(latestEvent.session_id)
      }

      if (latestEvent.error?.message) {
        throw new Error(latestEvent.error.message)
      }

      status.value = 'success'
    } catch (err) {
      if (isAbortError(err)) {
        status.value = 'stopped'
        return
      }

      status.value = 'error'
      error.value = err instanceof Error ? err.message : '请求失败'

      if (!assistantText) {
        updateAssistantMessage(assistantId, `请求失败：${error.value}`)
      }
    } finally {
      abortController.value = null
    }
  }

  const sendMessage = async (message: string): Promise<void> => {
    await sendInternal(message, {
      appendUserMessage: true,
      reuseLastAssistantMessage: false
    })
  }

  const regenerate = async (): Promise<void> => {
    if (!lastUserInput.value.trim()) {
      return
    }

    const lastMessage = getLastMessage(messages.value)
    if (lastMessage?.role === 'assistant') {
      messages.value = messages.value.slice(0, -1)
    }

    await sendInternal(lastUserInput.value, {
      appendUserMessage: false,
      reuseLastAssistantMessage: false
    })
  }

  const resumeStream = async (): Promise<void> => {
    if (status.value !== 'stopped' || !lastUserInput.value.trim()) {
      return
    }

    await sendInternal(lastUserInput.value, {
      appendUserMessage: false,
      reuseLastAssistantMessage: true
    })
  }

  return {
    status,
    messages,
    error,
    historyConversations,
    currentSessionId,
    sendMessage,
    stop,
    regenerate,
    resumeStream,
    loadHistoryConversations,
    loadConversationById,
    setSessionId,
    clearMessages
  }
}
