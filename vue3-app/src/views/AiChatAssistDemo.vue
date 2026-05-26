
<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { initChatAssist, type AIChatConfig, type ChatWidget } from '@lfaler/ai-chat-assist'
import { sendChatMessage, getChatHistory } from '@/api/chat'
import type { ChatRequest, ChatResponse } from '@/types/api/chat'

let widget: ChatWidget | null = null
let conversationId: string | null = null

// 伪造 API KEY（实际后端联调不需要 key，可自定义）
const apiKey = 'demo-key'

// 自定义 AIChatConfig，重写消息发送逻辑
const config: AIChatConfig = {
  apiKey,
  botName: 'AI Assist',
  welcomeMessage: '你好，这里是 ai-chat-assist 聊天控件演示。',
  inputPlaceholder: '请输入你的问题...',
  position: 'bottom-right',
  persistMessages: false,
  onMessageSent: async (message: string) => {
    // 发送到后端
    const req: ChatRequest = { conversationId, message }
    const res: ChatResponse = await sendChatMessage(req)
    conversationId = res.conversationId
    // 自动刷新历史
    if (widget && conversationId) {
      const history = await getChatHistory(conversationId)
      // 清空并重放历史
      widget.clearHistory()
      for (const item of history) {
        widget.sendCustomMessage(item.content)
      }
    }
  }
}

onMounted(() => {
  widget = initChatAssist(config)
})

onBeforeUnmount(() => {
  if (widget) widget.destroy()
  widget = null
  conversationId = null
})
</script>

<template>
  <div class="ai-chat-assist-demo">
    <h2>ai-chat-assist 聊天控件演示</h2>
    <p>本页面通过 JS 挂载 @lfaler/ai-chat-assist 聊天控件，并与后端 API 联动。</p>
    <p>点击右下角浮动按钮即可体验。</p>
  </div>
</template>

<style scoped>
.ai-chat-assist-demo {
  max-width: 600px;
  margin: 40px auto;
  background: var(--sm-color-bg-container, #fff);
  border-radius: var(--sm-border-radius, 8px);
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  padding: 24px;
}
</style>
