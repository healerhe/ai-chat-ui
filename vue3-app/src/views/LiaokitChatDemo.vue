<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { LiaoInputArea, LiaoMessageList } from '@yuandezuohua/liaokit'
import type { StandardMessage } from '@yuandezuohua/liaokit'
import {
  getChatHistory,
  getMappingTaskStatus,
  sendChatMessage,
  startMappingTask
} from '@/api/chat'
import type { ChatHistoryItem, ConfirmCard } from '@/types/api/chat'
import '@yuandezuohua/liaokit/dist/liaokit.css'

interface DemoMessage extends StandardMessage {
  sender: 'user' | 'assistant'
  role: 'user' | 'assistant'
  isSelf: boolean
  time: number
  type?: 'text' | 'image' | 'file' | 'system' | string
}

const route = useRoute()
const router = useRouter()

const input = ref('')
const conversationId = ref<string | null>(null)
const isSending = ref(false)
const isLoadingHistory = ref(false)

function createWelcomeMessage(): DemoMessage {
  const now = new Date()
  return {
    id: 'assistant-welcome',
    content:
      '你好，我是 Liaokit 后端联调示例助手。你可以直接说“帮我制作东坡区地图”，我会调用 backend-api 继续流程。',
    sender: 'assistant',
    role: 'assistant',
    isSelf: false,
    time: now.getTime(),
    timestamp: now
  }
}

const messages = ref<DemoMessage[]>([createWelcomeMessage()])

// 结果预览相关
const previewVisible = ref(false)
const previewImgUrl = ref('')
function openPreview(imgUrl: string) {
  previewImgUrl.value = imgUrl
  previewVisible.value = true
}
function closePreview() {
  previewVisible.value = false
  previewImgUrl.value = ''
}
function getDownloadFileName(imageUrl: string): string {
  try {
    const url = new URL(imageUrl, globalThis.location.origin)
    const rawName = url.pathname.split('/').pop() || 'map-result.png'
    return rawName.includes('.') ? rawName : `${rawName}.png`
  } catch {
    return `map-result-${Date.now()}.png`
  }
}

async function printPreview(): Promise<void> {
  if (!previewImgUrl.value) return

  const fileName = getDownloadFileName(previewImgUrl.value)
  const link = globalThis.document.createElement('a')

  try {
    const response = await globalThis.fetch(previewImgUrl.value)
    if (!response.ok) {
      throw new Error('download failed')
    }

    const blob = await response.blob()
    const objectUrl = globalThis.URL.createObjectURL(blob)
    link.href = objectUrl
    link.download = fileName
    globalThis.document.body.appendChild(link)
    link.click()
    link.remove()
    globalThis.URL.revokeObjectURL(objectUrl)
  } catch {
    // Fallback: let browser try to download directly from URL
    link.href = previewImgUrl.value
    link.download = fileName
    globalThis.document.body.appendChild(link)
    link.click()
    link.remove()
  }
}

const routeConversationId = computed<string | null>(() => {
  const id = route.params.id
  return typeof id === 'string' && id.trim() ? id : null
})

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`
}

function pushAssistantMessage(content: string): void {
  const now = new Date()
  messages.value.push({
    id: createId('assistant'),
    content,
    sender: 'assistant',
    role: 'assistant',
    isSelf: false,
    time: now.getTime(),
    timestamp: now
  })
}

function mapHistoryItemToDemoMessage(item: ChatHistoryItem): DemoMessage {
  const isUser = item.role === 'user'
  const safeDate = new Date(item.createdAt)
  const timestamp = Number.isNaN(safeDate.getTime()) ? new Date() : safeDate

  return {
    id: `history-${item.id}`,
    content: item.content,
    sender: isUser ? 'user' : 'assistant',
    role: isUser ? 'user' : 'assistant',
    isSelf: isUser,
    time: timestamp.getTime(),
    timestamp
  }
}

async function loadConversationHistory(id: string): Promise<void> {
  isLoadingHistory.value = true
  try {
    const history = await getChatHistory(id)
    if (history.length > 0) {
      messages.value = history.map(mapHistoryItemToDemoMessage)
    } else {
      messages.value = [createWelcomeMessage()]
    }
  } catch (error) {
    messages.value = [createWelcomeMessage()]
    const message = error instanceof Error ? error.message : '获取历史对话失败。'
    pushAssistantMessage(`加载会话历史失败：${message}`)
  } finally {
    isLoadingHistory.value = false
  }
}

watch(
  routeConversationId,
  async id => {
    if (!id) {
      conversationId.value = null
      messages.value = [createWelcomeMessage()]
      return
    }

    if (conversationId.value === id && messages.value.length > 1) {
      return
    }

    conversationId.value = id
    await loadConversationHistory(id)
  },
  { immediate: true }
)

async function wait(ms: number): Promise<void> {
  await new Promise(resolve => globalThis.setTimeout(resolve, ms))
}

async function pollMappingResult(taskId: number): Promise<void> {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const status = await getMappingTaskStatus(taskId)

    if (status.status === 'done') {
      const link = status.pngUrl
      if (link) {
        pushAssistantMessage(`制图已完成，你可以查看成果：${link}`)
        // 新增图片预览消息
        messages.value.push({
          id: createId('assistant-img'),
          content: link,
          type: 'result',
          sender: 'assistant',
          role: 'assistant',
          isSelf: false,
          time: Date.now(),
          timestamp: new Date()
        })
      } else {
        pushAssistantMessage('制图已完成，但未返回 pngUrl。')
      }
      return
    }

    if (status.status === 'failed') {
      pushAssistantMessage(`制图任务失败：${status.error ?? '请检查后端日志。'}`)
      return
    }

    await wait(2000)
  }

  pushAssistantMessage('制图轮询超时，请稍后在后端任务列表中查看状态。')
}

async function handleConfirmCard(card: ConfirmCard): Promise<void> {
  if (!conversationId.value) {
    return
  }

  pushAssistantMessage(
    `参数确认：地名 ${card.placeName}，地图模板 ${card.mapTemplate}，布局模板 ${card.layoutTemplate}，纸张 ${card.paperSize} ${card.paperOrientation}。`
  )

  const task = await startMappingTask({
    conversationId: conversationId.value,
    confirmToken: card.confirmToken,
    placeName: card.placeName,
    mapTemplate: card.mapTemplate,
    layoutTemplate: card.layoutTemplate,
    paperSize: card.paperSize,
    paperOrientation: card.paperOrientation
  })

  pushAssistantMessage(
    `制图任务已启动，taskId=${task.taskId}，当前状态 ${task.status}，正在轮询结果。`
  )
  await pollMappingResult(task.taskId)
}

async function handleSend(): Promise<void> {
  const content = input.value.trim()
  if (!content || isSending.value || isLoadingHistory.value) {
    return
  }

  const now = new Date()

  messages.value.push({
    id: createId('user'),
    content,
    sender: 'user',
    role: 'user',
    isSelf: true,
    time: now.getTime(),
    timestamp: now
  })

  input.value = ''

  // 插入 loading 占位
  const loadingId = 'assistant-loading'
  removeLoadingMessage()
  messages.value.push({
    id: loadingId,
    content: 'AI 正在思考...',
    sender: 'assistant',
    role: 'assistant',
    isSelf: false,
    time: Date.now(),
    timestamp: new Date()
  })

  isSending.value = true

  try {
    const response = await sendChatMessage({
      conversationId: conversationId.value,
      message: content
    })

    const wasNewConversation = !conversationId.value
    conversationId.value = response.conversationId

    if (wasNewConversation || routeConversationId.value !== response.conversationId) {
      await router.replace({
        name: 'liaokit-demo-conversation',
        params: { id: response.conversationId }
      })
    }

    removeLoadingMessage()
    pushAssistantMessage(response.message)

    if (response.type === 'confirm_card' && response.confirmCard) {
      await handleConfirmCard(response.confirmCard)
    }
  } catch (error) {
    removeLoadingMessage()
    const message = error instanceof Error ? error.message : '请求失败，请检查后端服务和跨域配置。'
    pushAssistantMessage(`请求后端失败：${message}`)
  } finally {
    isSending.value = false
  }
}

function removeLoadingMessage() {
  const idx = messages.value.findIndex(m => m.id === 'assistant-loading')
  if (idx !== -1) {
    messages.value.splice(idx, 1)
  }
}
</script>

<template>
  <section class="liaokit-demo-page" :class="{ 'with-preview': previewVisible }">
    <div class="liaokit-main-panel">
      <div class="liaokit-messages-wrap">
        <LiaoMessageList
          class="liaokit-message-list"
          :messages="messages"
          :show-avatar="false"
          :show-avatar-self="false"
        >
          <template #message-result="{ message }">
            <div class="liaokit-image-result">
              <img
                :src="message.content"
                alt="制图结果"
                style="
                  max-width: 180px;
                  max-height: 120px;
                  border: 1px solid #eee;
                  vertical-align: middle;
                "
              />
              <button class="liaokit-preview-btn" @click="openPreview(message.content)">
                查看结果
              </button>
            </div>
          </template>
        </LiaoMessageList>
      </div>
      <LiaoInputArea v-model="input" @send="handleSend" />
    </div>

    <div v-if="previewVisible" class="liaokit-preview-column">
      <div class="liaokit-preview-panel">
        <div class="liaokit-preview-header">
          <span class="liaokit-preview-title">制图结果</span>
          <div class="liaokit-preview-actions">
            <button class="liaokit-preview-btn" @click="printPreview">打印</button>
            <button class="liaokit-close-btn" aria-label="关闭预览" @click="closePreview">x</button>
          </div>
        </div>
        <div class="liaokit-preview-img-wrap">
          <img :src="previewImgUrl" alt="制图结果" class="liaokit-preview-img" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.liaokit-demo-page {
  box-sizing: border-box;
  height: 100%;
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: stretch;
  background: #fafbfc;
  gap: 0;
}

.liaokit-main-panel {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.liaokit-preview-column {
  flex: 0 0 50%;
  min-width: 0;
  height: 100%;
  display: flex;
  align-items: flex-end;
  padding: 8px;
}

.liaokit-preview-panel {
  width: 100%;
  height: 60%;
  background: #fff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  border-radius: 8px 8px 0 0;
  overflow: hidden;
}

.liaokit-preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #eee;
  background: #f7f7f7;
}
.liaokit-preview-title {
  font-weight: bold;
  font-size: 16px;
}

.liaokit-preview-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.liaokit-preview-btn {
  padding: 4px 12px;
  border: 1px solid #bbb;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.liaokit-preview-btn:hover {
  background: #f0f0f0;
}

.liaokit-close-btn {
  width: 28px;
  height: 28px;
  border: 1px solid #bbb;
  background: #fff;
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
}

.liaokit-close-btn:hover {
  background: #f0f0f0;
}

.liaokit-preview-img-wrap {
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  overflow: hidden;
}

.liaokit-preview-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
.liaokit-image-result {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin: 8px 0;
}
.liaokit-messages-wrap {
  flex: 1 1 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.liaokit-message-list {
  flex: 1 1 0;
  min-height: 0;
}

.liaokit-demo-header {
  padding: 16px 20px 12px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  border-bottom: 1px solid var(--sm-color-border, #e5e7eb);
  background: var(--sm-color-bg-container, #ffffff);
}

.liaokit-demo-title {
  margin: 0;
  font-size: 22px;
  line-height: 1.3;
}

.liaokit-demo-desc {
  margin: 8px 0 0;
  color: var(--sm-color-text-secondary, #6b7280);
  font-size: 14px;
}

.liaokit-demo-window {
  flex: 1;
  min-height: 0;
  height: auto;
}

.liaokit-demo-tip {
  margin: 0;
  color: var(--sm-color-text-secondary, #6b7280);
  font-size: 12px;
  word-break: break-all;
  max-width: 38%;
  text-align: right;
}

.liaokit-demo-window :deep(.liao-window) {
  height: 100%;
  border: none;
}

.liaokit-demo-window :deep(.liao-window-rounded) {
  border-radius: 0;
}

.liaokit-demo-window :deep(.liao-window-shadow) {
  box-shadow: none;
}
</style>
