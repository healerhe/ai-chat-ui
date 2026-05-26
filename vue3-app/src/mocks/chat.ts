import type { ChatResultData, Message, ChatConversation } from '@/types/message'

const now = Date.now()
const minutesAgo = (minutes: number): number => new Date(now - minutes * 60_000).getTime()

export const MOCK_CHAT_RESULTS: Record<string, ChatResultData> = {
  'result-yangtze-river': {
    resultId: 'result-yangtze-river',
    title: '长江流域分布图',
    summary: '展示长江干流与主要支流分布。',
    contents: [
      {
        id: 'result-yangtze-river-image',
        type: 'image',
        title: '长江流域预览',
        data: 'https://picsum.photos/seed/yangtze-river/1280/720'
      }
    ]
  },
  'result-jiangsu-population': {
    resultId: 'result-jiangsu-population',
    title: '江苏人口热力图',
    summary: '基于行政区人口密度生成的热力分布。',
    contents: [
      {
        id: 'result-jiangsu-population-image',
        type: 'image',
        title: '江苏人口热力预览',
        data: 'https://picsum.photos/seed/jiangsu-population/1280/720'
      }
    ]
  },
  'result-shanghai-gdp': {
    resultId: 'result-shanghai-gdp',
    title: '上海行政区 GDP 分级设色图',
    summary: '按行政区 GDP 数值分级设色。',
    contents: [
      {
        id: 'result-shanghai-gdp-image',
        type: 'image',
        title: '上海 GDP 预览',
        data: 'https://picsum.photos/seed/shanghai-gdp/1280/720'
      }
    ]
  }
}

export const MOCK_CHAT_CONVERSATIONS: ChatConversation[] = [
  {
    id: 'conversation-mock-1',
    title: '长江流域地图讨论',
    updatedAt: minutesAgo(5),
    messages: [
      {
        id: 'conversation-mock-1-u1',
        role: 'user',
        content: '创建中国长江流域分布地图',
        timestamp: minutesAgo(18)
      },
      {
        id: 'conversation-mock-1-a1',
        role: 'assistant',
        content: '已识别长江流域主题，可生成流域主图层与支流标注。',
        timestamp: minutesAgo(17)
      },
      {
        id: 'conversation-mock-1-a2',
        role: 'assistant',
        content: '已生成预览，你可以查看结果或地图。',
        timestamp: minutesAgo(5),
        actions: [
          {
            label: '查看结果',
            type: 'view-result',
            resultId: 'result-yangtze-river'
          },
          {
            label: '查看地图',
            type: 'view-map',
            resultId: 'result-yangtze-river'
          }
        ]
      }
    ]
  },
  {
    id: 'conversation-mock-2',
    title: '江苏人口热力图',
    updatedAt: minutesAgo(35),
    messages: [
      {
        id: 'conversation-mock-2-u1',
        role: 'user',
        content: '创建江苏省人口热力地图',
        timestamp: minutesAgo(45)
      },
      {
        id: 'conversation-mock-2-a1',
        role: 'assistant',
        content: '建议按县区人口密度分级展示，并叠加省界。',
        timestamp: minutesAgo(42)
      },
      {
        id: 'conversation-mock-2-a2',
        role: 'assistant',
        content: '热力图已准备完成。',
        timestamp: minutesAgo(35),
        actions: [
          {
            label: '查看结果',
            type: 'view-result',
            resultId: 'result-jiangsu-population'
          }
        ]
      }
    ]
  },
  {
    id: 'conversation-mock-3',
    title: '上海 GDP 分级设色',
    updatedAt: minutesAgo(90),
    messages: [
      {
        id: 'conversation-mock-3-u1',
        role: 'user',
        content: '创建上海市行政区 GDP 分级设色地图',
        timestamp: minutesAgo(100)
      },
      {
        id: 'conversation-mock-3-a1',
        role: 'assistant',
        content: '已按行政区 GDP 分级配色，建议增加图例说明。',
        timestamp: minutesAgo(90),
        actions: [
          {
            label: '查看结果',
            type: 'view-result',
            resultId: 'result-shanghai-gdp'
          }
        ]
      }
    ]
  },
  {
    id: 'conversation-mock-4',
    title: '江苏人口热力图2',
    updatedAt: minutesAgo(3500),
    messages: [
      {
        id: 'conversation-mock-4-u1',
        role: 'user',
        content: '创建江苏省人口热力地图',
        timestamp: minutesAgo(4500)
      },
      {
        id: 'conversation-mock-4-a1',
        role: 'assistant',
        content: '建议按县区人口密度分级展示，并叠加省界。',
        timestamp: minutesAgo(4200)
      }
    ]
  }
]

export const cloneMessage = (message: Message): Message => ({
  ...message,
  actions: message.actions?.map(action => ({ ...action }))
})

export const cloneMessages = (messages: Message[]): Message[] => messages.map(cloneMessage)
