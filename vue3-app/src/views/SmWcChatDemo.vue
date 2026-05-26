<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQwenAgent } from '@/composables/useQwenAgent'
import type { SendMessageDetail } from '@/types/message'

const route = useRoute()
const router = useRouter()

const routeConversationId = computed<string | undefined>(() => {
  const id = route.params.id
  return typeof id === 'string' ? id : undefined
})

const welcomePrompts = [
  '创建四川省旅游景区地图',
  '使用旅游景区分布布局创建四川省旅游景区地图',
  '使用深色布局创建浅色行政区划图'
]
const welcomeTitle = 'WebXPro'
const welcomeDescription = '一句话智能制图助手'

const FALLBACK_ERROR_MESSAGE = '抱歉，服务暂时不可用，请稍后再试。'

const {
  status,
  messages,
  error,
  currentSessionId,
  sendMessage: sendAgentMessage,
  stop,
  regenerate,
  resumeStream,
  setSessionId,
  clearMessages,
  loadHistoryConversations,
  loadConversationById
} = useQwenAgent({
  sessionId: routeConversationId.value ?? null,
  userId: 'sm-wc-user',
  agentId: 'default'
})

const displayMessages = computed(() => messages.value)
const displayIsLoading = computed<boolean>(() => status.value === 'streaming')

watch(
  routeConversationId,
  async id => {
    if (!id) {
      setSessionId(null)
      clearMessages()
      return
    }

    setSessionId(id)
  },
  { immediate: true }
)

watch(currentSessionId, async sessionId => {
  if (!sessionId || routeConversationId.value === sessionId) {
    return
  }

  await router.push({
    name: 'sm-wc-chat-conversation',
    params: { id: sessionId }
  })
})

const dispatchMessage = async (rawMessage: string): Promise<void> => {
  const userText = rawMessage.trim()

  if (!userText || status.value === 'streaming') {
    return
  }

  try {
    currentSessionId.value = 'new-session-' + Date.now()
    await sendAgentMessage(userText)
  } catch {
    messages.value = [
      ...messages.value,
      {
        id: `error-${Date.now()}`,
        role: 'assistant',
        content: FALLBACK_ERROR_MESSAGE,
        timestamp: new Date().toISOString()
      }
    ]
  }
}

const handleSend = async (event: Event): Promise<void> => {
  const customEvent = event as CustomEvent<SendMessageDetail>
  const rawMessage = customEvent.detail?.message ?? ''
  await dispatchMessage(rawMessage)
}

const handleStop = (): void => {
  stop()
}

const handleRegenerate = async (): Promise<void> => {
  await regenerate()
}

const handleResumeStream = async (_event: Event): Promise<void> => {
  await resumeStream()
}

onMounted(async () => {
  try {
    await loadHistoryConversations()
    if (routeConversationId.value) {
      const history = await loadConversationById(routeConversationId.value)
      messages.value = history.messages ?? []
    }
  } catch {
    if (!error.value) {
      error.value = '历史会话加载失败'
    }
  }
})
</script>

<template>
  <section class="chat-page">
    {{ displayIsLoading }}
    <sm-wc-ai-chat
      class="chat-panel"
      :conversation-id="routeConversationId ?? ''"
      :messages.prop="displayMessages"
      :loading.prop="displayIsLoading"
      @send-message="handleSend"
      @stop="handleStop"
      @resume-stream="handleResumeStream"
      @regenerate="handleRegenerate"
    >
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
          @select-prompt="dispatchMessage(($event as CustomEvent<string>).detail)"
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
