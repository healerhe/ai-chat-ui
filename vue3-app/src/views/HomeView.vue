<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { getHistoryByConversation, getHistoryConversations } from '@/api/chat-api'
import { mockChatService } from '@/services/mock-chat-service'
import type {
  ActiveStreamState,
  ChatConversation,
  ContinuePausedMessageDetail,
  Message,
  MessageActionClickDetail,
  SendMessageDetail,
  StreamEvent
} from '@/types/message'
import type {
  ChatResultData,
  DeleteConversationDetail,
  RenameConversationDetail,
  ResultPanelState,
  SwitchConversationDetail
} from 'lit-components'
import { useChatStore } from '@/stores/chat'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const chatStore = useChatStore()
const { activeConversationId, messages, isLoading, conversations } = storeToRefs(chatStore)

const route = useRoute()
const router = useRouter()

const routeConversationId = computed<string | undefined>(() => {
  const id = route.params.id
  return typeof id === 'string' ? id : undefined
})

const hasConversation = computed<boolean>(() => Boolean(routeConversationId.value))
const displayMessages = computed(() => (hasConversation.value ? messages.value : []))
const displayIsLoading = computed(() => (hasConversation.value ? isLoading.value : false))

const welcomePrompts = [
  '创建中国河流分布地图',
  '创建江苏省人口热力地图',
  '创建上海市行政区 GDP 分级设色地图',
  '创建全国高铁线路示意地图'
]
const welcomeTitle = 'WebXPro'
const welcomeDescription = '一句话智能制图助手'

const FALLBACK_ERROR_MESSAGE = '抱歉，服务暂时不可用，请稍后再试。'
const RESULT_ERROR_MESSAGE = '结果加载失败，请稍后重试。'
const EXPORT_ERROR_MESSAGE = '导出失败，请稍后重试。'

interface ChatResultState extends ResultPanelState {
  activeResultId: string
}

const createInitialResultState = (): ChatResultState => ({
  open: false,
  loading: false,
  error: '',
  data: null,
  activeResultId: ''
})

const resultState = ref<ChatResultState>(createInitialResultState())
const activeStream = ref<ActiveStreamState | null>(null)
const historySessionMap = ref<Record<string, ChatConversation>>({})
const chatResultState = computed<ResultPanelState>(() => ({
  open: hasConversation.value && resultState.value.open,
  loading: resultState.value.loading,
  error: resultState.value.error,
  data: resultState.value.data
}))

const conversationItems = computed<ChatConversation[]>(() => {
  return Object.values(conversations.value)
    .slice()
    .sort((a, b) => +b.updatedAt - +a.updatedAt)
    .map(conversation => {
      const historyMeta = historySessionMap.value[conversation.id]
      const title = conversation.title || historyMeta?.title || '新建会话'

      return {
        id: conversation.id,
        title,
        updatedAt: conversation.updatedAt
      }
    })
})

const resetResultPanel = (): void => {
  resultState.value = createInitialResultState()
}

const openResultPanel = async (resultId: string): Promise<void> => {
  resultState.value = {
    ...resultState.value,
    open: true,
    loading: true,
    error: '',
    data: null,
    activeResultId: resultId
  }

  try {
    const data: ChatResultData = await mockChatService.getResult(resultId)
    resultState.value = {
      ...resultState.value,
      open: true,
      loading: false,
      error: '',
      data
    }
  } catch {
    resultState.value = {
      ...resultState.value,
      open: true,
      loading: false,
      error: RESULT_ERROR_MESSAGE,
      data: null
    }
  }
}

const handleMessageAction = async (event: Event): Promise<void> => {
  const customEvent = event as CustomEvent<MessageActionClickDetail>
  const action = customEvent.detail?.action
  const resultId = typeof action?.resultId === 'string' ? action.resultId : ''

  if (!resultId) {
    return
  }

  await openResultPanel(resultId)
}

const handleCloseResult = (): void => {
  resetResultPanel()
}

const handlePrintResult = async (event: Event): Promise<void> => {
  const customEvent = event as CustomEvent<string>
  const resultId = customEvent.detail || resultState.value.activeResultId

  if (!resultId) {
    return
  }

  try {
    await mockChatService.exportResult(resultId)
  } catch {
    resultState.value = {
      ...resultState.value,
      error: EXPORT_ERROR_MESSAGE
    }
  }
}

const handleStop = async (): Promise<void> => {
  if (!displayIsLoading.value || !activeStream.value) {
    return
  }

  activeStream.value = {
    ...activeStream.value,
    stopped: true
  }

  if (activeStream.value.assistantMessageId) {
    chatStore.setMessageStops(
      activeStream.value.assistantMessageId,
      true,
      activeStream.value.conversationId
    )
  }

  await mockChatService.pauseMessage(activeStream.value.conversationId)
}

const handleStreamEvent = (
  streamEvent: StreamEvent,
  conversationId: string,
  currentAssistantId: string | null
): string | null => {
  if (streamEvent.type === 'message-start') {
    chatStore.appendAssistantMessage(streamEvent.messageId, conversationId)
    return streamEvent.messageId
  }

  if (streamEvent.type === 'message-delta') {
    chatStore.appendAssistantDelta(streamEvent.messageId, streamEvent.delta, conversationId)
    return currentAssistantId
  }

  if (streamEvent.actions?.length) {
    chatStore.setMessageActions(streamEvent.messageId, streamEvent.actions, conversationId)
  }

  return null
}

const applySendFallback = (conversationId: string, currentAssistantId: string | null): void => {
  if (currentAssistantId) {
    chatStore.setAssistantError(currentAssistantId, FALLBACK_ERROR_MESSAGE, conversationId)
    return
  }

  const fallbackId = `assistant-error-${Date.now()}`
  chatStore.appendAssistantMessage(fallbackId, conversationId)
  chatStore.setAssistantError(fallbackId, FALLBACK_ERROR_MESSAGE, conversationId)
}

const sendMessage = async (rawMessage: string): Promise<void> => {
  const userText = rawMessage.trim()

  if (!userText || displayIsLoading.value) {
    return
  }

  const currentConversationId = routeConversationId.value ?? chatStore.createConversation()

  if (!routeConversationId.value) {
    await router.push({
      name: 'chat-conversation',
      params: { id: currentConversationId }
    })
  }

  chatStore.appendUserMessage(userText, currentConversationId)
  const historyForApi = chatStore.getMessages(currentConversationId)
  chatStore.setLoading(true, currentConversationId)
  activeStream.value = {
    conversationId: currentConversationId,
    stopped: false,
    assistantMessageId: null
  }
  let currentAssistantId: string | null = null
  let streamStoppedByUser = false

  try {
    for await (const chunk of mockChatService.sendMessageStream({
      message: userText,
      history: historyForApi,
      shouldStop: () => activeStream.value?.stopped ?? false
    })) {
      const streamEvent: StreamEvent = chunk
      currentAssistantId = handleStreamEvent(streamEvent, currentConversationId, currentAssistantId)

      if (streamEvent.type === 'message-start' && activeStream.value) {
        activeStream.value = {
          ...activeStream.value,
          assistantMessageId: streamEvent.messageId
        }
      }
    }

    streamStoppedByUser = activeStream.value?.stopped ?? false
    if (streamStoppedByUser && currentAssistantId) {
      chatStore.setMessageStops(currentAssistantId, true, currentConversationId)
    }
  } catch {
    if (!streamStoppedByUser) {
      applySendFallback(currentConversationId, currentAssistantId)
    }
  } finally {
    activeStream.value = null
    chatStore.setLoading(false, currentConversationId)
  }
}

const resumeStreamMessage = async (conversationId: string, messageId: string): Promise<void> => {
  const historyForApi = chatStore.getMessages(conversationId)
  chatStore.setLoading(true, conversationId)
  activeStream.value = {
    conversationId: conversationId,
    stopped: false,
    assistantMessageId: messageId
  }

  let streamStoppedByUser = false

  try {
    for await (const chunk of mockChatService.sendMessageStream({
      message: '',
      history: historyForApi,
      continueMessageId: messageId,
      shouldStop: () => activeStream.value?.stopped ?? false
    })) {
      const streamEvent: StreamEvent = chunk

      if (streamEvent.type === 'message-delta') {
        chatStore.appendAssistantDelta(messageId, streamEvent.delta, conversationId)
        continue
      }

      if (streamEvent.type === 'message-end' && streamEvent.actions?.length) {
        chatStore.setMessageActions(messageId, streamEvent.actions, conversationId)
      }
    }

    streamStoppedByUser = activeStream.value?.stopped ?? false
    if (streamStoppedByUser) {
      chatStore.setMessageStops(messageId, true, conversationId)
    }
  } catch {
    if (!streamStoppedByUser) {
      chatStore.setAssistantError(messageId, FALLBACK_ERROR_MESSAGE, conversationId)
    }
  } finally {
    activeStream.value = null
    chatStore.setLoading(false, conversationId)
  }
}

const handleResumeStream = async (event: Event): Promise<void> => {
  const customEvent = event as CustomEvent<ContinuePausedMessageDetail>
  const messageId = customEvent.detail?.messageId
  const currentConversationId = routeConversationId.value

  if (!messageId || !currentConversationId || displayIsLoading.value) {
    return
  }

  const targetMessage = chatStore
    .getMessages(currentConversationId)
    .find((item: Message) => item.id === messageId && item.role === 'assistant')

  if (!targetMessage) {
    return
  }

  chatStore.moveMessageToEnd(messageId, currentConversationId)
  chatStore.setMessageStops(messageId, false, currentConversationId)
  await resumeStreamMessage(currentConversationId, messageId)
}

const handleRegenerate = async (): Promise<void> => {
  // TODO: 目前重生成直接调用发送接口，后续可以增加专门的重生成接口以区分用户意图，并优化相关逻辑
}

const handleCreateConversation = async (): Promise<void> => {
  resetResultPanel()
  await router.push({
    name: 'chat-home'
  })
}

const handleSwitchConversationEvent = async (event: Event): Promise<void> => {
  resetResultPanel()
  const customEvent = event as CustomEvent<SwitchConversationDetail>
  const conversationId = customEvent.detail?.conversationId

  if (!conversationId) {
    return
  }

  if (routeConversationId.value === conversationId) {
    return
  }

  await router.push({
    name: 'chat-conversation',
    params: { id: conversationId }
  })
}

const handleDeleteConversationEvent = async (event: Event): Promise<void> => {
  resetResultPanel()
  const customEvent = event as CustomEvent<DeleteConversationDetail>
  const conversationId = customEvent.detail?.conversationId

  if (!conversationId) {
    return
  }

  chatStore.deleteConversation(conversationId)
  delete historySessionMap.value[conversationId]

  if (routeConversationId.value === conversationId) {
    await router.push({ name: 'chat-home' })
  }
}

const handleRenameConversationEvent = async (event: Event): Promise<void> => {
  const customEvent = event as CustomEvent<RenameConversationDetail>
  const conversationId = customEvent.detail?.conversationId
  const title = customEvent.detail?.title?.trim() || ''

  if (!conversationId) {
    return
  }

  const nextTitle = globalThis.prompt('请输入新的会话名称', title)
  const normalizedTitle = nextTitle?.trim()

  if (!normalizedTitle) {
    return
  }

  chatStore.renameConversation(conversationId, normalizedTitle)

  const historyMeta = historySessionMap.value[conversationId]
  if (historyMeta) {
    historySessionMap.value = {
      ...historySessionMap.value,
      [conversationId]: {
        ...historyMeta,
        title: normalizedTitle
      }
    }
  }
}

const syncHistorySessionsToStore = (items: ChatConversation[]): void => {
  for (const item of items) {
    chatStore.ensureConversation(item.id)
    const updatedAt = new Date(item.updatedAt).getTime()
    chatStore.patchConversation(item.id, conversation => ({
      ...conversation,
      conversationId: item.id,
      title: item.title,
      updatedAt: Number.isNaN(updatedAt) ? conversation.updatedAt : updatedAt
    }))
  }
}

const loadHistoryConversationsOnEnter = async (): Promise<void> => {
  const items = await getHistoryConversations()
  historySessionMap.value = items.reduce<Record<string, ChatConversation>>((acc, item) => {
    acc[item.id] = item
    return acc
  }, {})
  syncHistorySessionsToStore(items)
}

const loadHistoryMessagesByConversation = async (id: string, refresh = false): Promise<void> => {
  if (!refresh && !historySessionMap.value[id]) {
    return
  }
  const historyMessages = await getHistoryByConversation(id)
  chatStore.patchConversation(id, conversation => ({
    ...conversation,
    messages: historyMessages
  }))
}

const handlePromptSelect = async (event: Event): Promise<void> => {
  const customEvent = event as CustomEvent<string>
  const prompt = customEvent.detail
  await sendMessage(prompt)
}

const handleSend = async (event: Event): Promise<void> => {
  const customEvent = event as CustomEvent<SendMessageDetail>
  const rawMessage = customEvent.detail?.message ?? ''
  await sendMessage(rawMessage)
}

watch(
  routeConversationId,
  async conversationId => {
    if (!conversationId) {
      resetResultPanel()
      return
    }

    chatStore.ensureConversation(conversationId)
    chatStore.setActiveConversation(conversationId)

    try {
      await loadHistoryMessagesByConversation(conversationId)
    } catch {
      // Keep current local conversation state when history loading fails.
    }
  },
  { immediate: true }
)

onMounted(async () => {
  try {
    await loadHistoryConversationsOnEnter()

    const id = routeConversationId.value
    if (id) {
      await loadHistoryMessagesByConversation(id)
    }
  } catch {
    // Keep existing local conversations if history conversation list loading fails.
  }
})
</script>

<template>
  <Teleport to="#layout-left-sidebar-content">
    <sm-wc-ai-chat-conversations
      :conversations.prop="conversationItems"
      :activeConversationId.prop="activeConversationId ?? ''"
      @create="handleCreateConversation"
      @change="handleSwitchConversationEvent"
      @delete="handleDeleteConversationEvent"
      @rename="handleRenameConversationEvent"
    ></sm-wc-ai-chat-conversations>
  </Teleport>

  <section class="chat-page">
    <sm-wc-ai-chat
      class="chat-panel"
      :conversation-id="routeConversationId ?? ''"
      :showResult.prop="chatResultState.open"
      :messages.prop="displayMessages"
      :loading.prop="displayIsLoading"
      @send-message="handleSend"
      @stop="handleStop"
      @resume-stream="handleResumeStream"
      @regenerate="handleRegenerate"
      @message-action="handleMessageAction"
      @close-result="handleCloseResult"
      @print-result="handlePrintResult"
    >
      <sm-wc-ai-result-panel
        slot="result"
        :resultData.prop="chatResultState.data"
        :loading.prop="chatResultState.loading"
        :error.prop="chatResultState.error"
      ></sm-wc-ai-result-panel>

      <div slot="welcome">
        <sm-wc-ai-chat-welcome
          :logo.prop="'https://mdn.alipayobjects.com/huamei_iwk9zp/afts/img/A*s5sNRo5LjfQAAAAAAAAAAAAADgCCAQ/fmt.webp'"
          :title.prop="welcomeTitle"
          :description.prop="welcomeDescription"
        >
        </sm-wc-ai-chat-welcome>
        <sm-wc-ai-chat-prompts
          class="prompts"
          :prompts.prop="welcomePrompts"
          @select-prompt="handlePromptSelect"
        ></sm-wc-ai-chat-prompts>
      </div>
    </sm-wc-ai-chat>
  </section>
</template>

<style scoped>
.chat-page {
  height: 100%;
}

.chat-panel {
  display: block;
  width: 100%;
  height: 100%;
}
.prompts {
  margin-top: 16px;
}
</style>
