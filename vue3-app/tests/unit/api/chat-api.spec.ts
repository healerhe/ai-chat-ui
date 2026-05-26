import { describe, expect, it } from 'vitest'
import { sendMessageStream } from '@/api/chat-api'
import type { Message, SendMessageStreamParams, StreamEvent } from '@/types/message'

const collectFirstAssistantMessageContent = async (
  params: SendMessageStreamParams
): Promise<{ messageId: string; content: string }> => {
  let targetMessageId: string | null = null
  let content = ''

  for await (const chunk of sendMessageStream(params)) {
    const streamEvent: StreamEvent = chunk

    if (streamEvent.type === 'message-start' && !targetMessageId) {
      targetMessageId = streamEvent.messageId
      continue
    }

    if (!targetMessageId || streamEvent.messageId !== targetMessageId) {
      continue
    }

    if (streamEvent.type === 'message-delta') {
      content += streamEvent.delta
      continue
    }

    if (streamEvent.type === 'message-end') {
      return { messageId: targetMessageId, content }
    }
  }

  throw new Error('Unable to collect first assistant message content')
}

describe('chat-api continuation stream', () => {
  it('continues paused message remaining content instead of generating a new reply', async () => {
    const history: Message[] = []
    const message = '创建中国河流分布地图'

    const expected = await collectFirstAssistantMessageContent({
      message,
      history,
    })

    let shouldStop = false
    let pausedMessageId: string | null = null
    let partialContent = ''

    for await (const chunk of sendMessageStream({
      message,
      history,
      shouldStop: () => shouldStop,
    })) {
      if (chunk.type === 'message-start' && !pausedMessageId) {
        pausedMessageId = chunk.messageId
        continue
      }

      if (!pausedMessageId || chunk.messageId !== pausedMessageId) {
        continue
      }

      if (chunk.type === 'message-delta') {
        partialContent += chunk.delta

        if (partialContent.length >= 12) {
          shouldStop = true
        }
      }
    }

    expect(pausedMessageId).toBeTruthy()
    expect(partialContent.length).toBeGreaterThan(0)
    expect(partialContent.length).toBeLessThan(expected.content.length)

    let resumedContent = ''
    let reachedEnd = false

    for await (const chunk of sendMessageStream({
      message: '',
      history,
      continueMessageId: pausedMessageId ?? undefined,
    })) {
      if (chunk.messageId !== pausedMessageId) {
        throw new Error('Continuation should keep the same message id')
      }

      if (chunk.type === 'message-delta') {
        resumedContent += chunk.delta
      }

      if (chunk.type === 'message-end') {
        reachedEnd = true
      }
    }

    const mergedContent = partialContent + resumedContent
    expect(reachedEnd).toBe(true)
    expect(mergedContent).toBe(expected.content)
    expect(mergedContent).not.toContain('我会结合你前面的对话继续跟进。')
  })
})
