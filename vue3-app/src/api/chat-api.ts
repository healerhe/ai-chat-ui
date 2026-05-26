import type {
  ChatResultData,
  Message,
  MessageAction,
  PauseMessageResponse,
  SendMessageStreamParams,
  StreamEvent,
  ChatConversation,
  PendingContinuation,
  MockReply
} from '@/types/message'
import { MOCK_CHAT_RESULTS, MOCK_CHAT_CONVERSATIONS, cloneMessages } from '@/mocks/chat'
import { createMessageId } from '@/utils/common/id'

const sleep = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms))

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

const createResultId = (topic: string): string =>
  `result-${Date.now()}-${slugify(topic).slice(0, 20) || 'map'}`

const resultDatabase = new Map<string, ChatResultData>(Object.entries(MOCK_CHAT_RESULTS))
const pausedContinuations = new Map<string, PendingContinuation>()

export const getHistoryConversations = async (): Promise<ChatConversation[]> => {
  await sleep(160)
  return MOCK_CHAT_CONVERSATIONS
    .slice()
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .map(conversation => ({
      id: conversation.id,
      title: conversation.title,
      updatedAt: conversation.updatedAt,
      messages: conversation.messages
    }))
}

export const getHistoryByConversation = async (conversationId: string): Promise<Message[]> => {
  await sleep(180)
  const target = MOCK_CHAT_CONVERSATIONS.find(conversation => conversation.id === conversationId)
  return target ? cloneMessages(target.messages ?? []) : []
}

const getNameFromHistory = (history: Message[]): string | null => {
  const allUserText = history
    .filter(item => item.role === 'user')
    .map(item => item.content)
    .join(' ')

  const named = /我叫\s*([\u4e00-\u9fa5A-Za-z0-9_-]{1,20})/.exec(allUserText)
  return named?.[1] ?? null
}

const getLatestUserName = (message: string, history: Message[]): string | null => {
  const fromCurrent = /我叫\s*([\u4e00-\u9fa5A-Za-z0-9_-]{1,20})/.exec(message)
  if (fromCurrent?.[1]) {
    return fromCurrent[1]
  }
  return getNameFromHistory(history)
}

const buildReplies = (params: SendMessageStreamParams): MockReply[] => {
  const rawInput = params.message.trim()
  const input = rawInput.toLowerCase()
  const name = getLatestUserName(rawInput, params.history)
  const politeName = name ? `，${name}` : ''
  const createMapMatch = /(创建|生成)(?:一幅|一张)?(?:带有)?(.+?)地图/.exec(rawInput)

  if (createMapMatch?.[2]) {
    const topic = createMapMatch[2].trim().replace(/[，。,.！？!?]/g, '') || '专题要素'
    const resultId = createResultId(topic)

    resultDatabase.set(resultId, {
      resultId,
      title: `${topic}地图`,
      summary: `该结果为 ${topic} 地图的 mock 输出，后续可扩展矢量图层、统计摘要和图例配置。`,
      contents: [
        {
          id: `${resultId}-image`,
          type: 'image',
          title: `${topic}地图预览`,
          data: 'https://picsum.photos/seed/webxpro-map/1280/720'
        },
        {
          id: `${resultId}-text`,
          type: 'text',
          title: '结果说明',
          data: `当前结果围绕“${topic}”生成，后续可以追加图层控制、属性筛选和专题分析报告。`
        }
      ]
    })

    const actions: MessageAction[] = [
      {
        label: '查看结果',
        type: 'view-result',
        resultId,
        resultTitle: `${topic}地图`
      },
      {
        label: '查看地图',
        type: 'view-map',
        resultId,
        resultTitle: `${topic}地图`
      }
    ]

    return [
      {
        content: `收到${politeName}，我先给你一个快速结论：该地图需求可直接进入专题制图流程。`
      },
      {
        content: `## 地图创建方案${politeName}

已识别需求：**创建一幅${topic}地图**。

### 推荐图层
- 行政区边界图层
- ${topic}主题要素图层
- 标注与图例图层

### 输出建议
1. 优先使用分级设色展示整体分布。
2. 重点区域增加点标注与说明。
3. 最终导出一份静态图和一份交互图。

### Mock 配置示例

\`\`\`json
{
  "mapScope": "中国",
  "theme": "${topic}",
  "layers": ["boundary", "theme", "label", "legend"],
  "output": ["png", "interactive"]
}
\`\`\`

"好的，已获取到可用的地图模板和布局模板。

我们开始制图任务：

1. **行政地区名**：您输入了“四川省”，系统已确认存在该地名。
2. **地图模板**：可选模板有：
   - 四川省旅游景区地图
   - 浅色行政区划图
   - 深色行政区划图
3. **布局模板**：可选模板有：
   - 旅游景区分布布局
   - 深色布局
   - 浅色布局

请从以上列表中选择一个**地图模板**和一个**布局模板**。  
纸张大小默认为 A4，方向默认为横向（LANDSCAPE），如需修改请一并说明。" 

如果你愿意，我下一步可以继续帮你生成“颜色方案 + 标注规则 + 图例文案”。\n\n你可以点击下方按钮继续：查看结果 / 查看地图。`,
        actions
      }
    ]
  }
  if (/帮助|help|能做什么/.test(input)) {
    return [
      {
        content:
          '我可以帮你做这些事：\n1. 总结和润色文本\n2. 生成方案和步骤\n3. 解释代码与报错\n4. 头脑风暴和学习计划\n5. 多轮对话持续跟进你的上下文'
      }
    ]
  }

  if (/再见|拜拜|bye/.test(input)) {
    return [{ content: `好的${politeName}，很高兴和你聊天。需要我时随时回来。` }]
  }

  const contextHint =
    params.history.length > 2 ? '我会结合你前面的对话继续跟进。' : '我们可以从这个问题继续展开。'
  return [
    {
      content: `你说的是：“${rawInput}”。${contextHint}如果你希望做地图类任务，可以直接告诉我“范围 + 要素 + 展现方式”，我会按制图步骤给你方案。`
    }
  ]
}

export const getChatResult = async (resultId: string): Promise<ChatResultData> => {
  await sleep(260)
  const result = resultDatabase.get(resultId)
  if (result) {
    return result
  }

  return {
    resultId,
    title: '默认地图结果',
    summary: '未命中具体结果，返回默认 mock 数据。',
    contents: [
      {
        id: `${resultId}-default-image`,
        type: 'image',
        title: '默认地图预览',
        data: 'https://picsum.photos/seed/webxpro-default/1280/720'
      }
    ]
  }
}

export const exportChatResult = async (resultId: string): Promise<void> => {
  await sleep(400)
  const content =
    'resultId, title, summary, contents\n' +
    `${resultId}, 导出结果标题, 导出结果摘要, 导出结果内容详情`
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${resultId}_result.zip`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export const pauseMessageStream = async (conversationId: string): Promise<PauseMessageResponse> => {
  await sleep(120)
  return {
    paused: true,
    conversationId,
    timestamp: new Date().toISOString()
  }
}

export async function* sendMessageStream(
  params: SendMessageStreamParams
): AsyncGenerator<StreamEvent, void, unknown> {
  if (params.continueMessageId) {
    const pending = pausedContinuations.get(params.continueMessageId)
    if (!pending) {
      throw new Error('No pending continuation for message')
    }

    for (let index = 0; index < pending.remainingContent.length; index += 1) {
      if (params.shouldStop?.()) {
        pausedContinuations.set(params.continueMessageId, {
          remainingContent: pending.remainingContent.slice(index),
          actions: pending.actions
        })
        return
      }

      yield {
        type: 'message-delta',
        messageId: params.continueMessageId,
        delta: pending.remainingContent[index]
      }
      await sleep(16 + Math.floor(Math.random() * 20))
    }

    pausedContinuations.delete(params.continueMessageId)
    yield { type: 'message-end', messageId: params.continueMessageId, actions: pending.actions }
    return
  }

  const replies = buildReplies(params)

  for (const reply of replies) {
    if (params.shouldStop?.()) {
      return
    }

    const messageId = createMessageId('assistant')
    yield { type: 'message-start', messageId }

    for (let index = 0; index < reply.content.length; index += 1) {
      if (params.shouldStop?.()) {
        pausedContinuations.set(messageId, {
          remainingContent: reply.content.slice(index),
          actions: reply.actions
        })
        return
      }

      yield { type: 'message-delta', messageId, delta: reply.content[index] }
      await sleep(16 + Math.floor(Math.random() * 20))
    }

    pausedContinuations.delete(messageId)
    yield { type: 'message-end', messageId, actions: reply.actions }
    await sleep(120)
  }
}
