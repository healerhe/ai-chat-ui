import { describe, expect, it, vi } from 'vitest';
import './ai-chat-messages';
import type { ChatMessage } from '.';
import type { AiChatMessages } from './ai-chat-messages';

describe('sm-wc-ai-chat-messages', () => {
  it('renders user and assistant messages', async () => {
    const el = document.createElement('sm-wc-ai-chat-messages') as AiChatMessages;
    const messages: ChatMessage[] = [
      { id: 'u1', role: 'user', content: '你好' },
      { id: 'a1', role: 'assistant', content: '这是 **加粗** 文本' },
    ];
    el.messages = messages;

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelectorAll('.message-row').length).toBe(2);
    expect(el.shadowRoot?.querySelector('.bubble.user')?.textContent).toContain('你好');
    expect(el.shadowRoot?.querySelector('.bubble.assistant')?.innerHTML).toContain('<strong>加粗</strong>');
  });

  it('emits jump-to-bottom-change when scrolled away from bottom', async () => {
    const el = document.createElement('sm-wc-ai-chat-messages') as AiChatMessages;
    const onChange = vi.fn();

    el.addEventListener('jump-to-bottom-change', (event) => {
      const customEvent = event as CustomEvent<{ showJumpToBottom: boolean }>;
      onChange(customEvent.detail.showJumpToBottom);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const container = el.shadowRoot?.querySelector('.messages-scroll') as HTMLDivElement;
    Object.defineProperty(container, 'scrollTop', { value: 0, configurable: true, writable: true });
    Object.defineProperty(container, 'scrollHeight', { value: 200, configurable: true });
    Object.defineProperty(container, 'clientHeight', { value: 100, configurable: true });

    container.dispatchEvent(new Event('scroll'));

    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('renders continue button for paused assistant message and emits event', async () => {
    const el = document.createElement('sm-wc-ai-chat-messages') as AiChatMessages;
    const onContinue = vi.fn();

    el.messages = [
      {
        id: 'a-paused-1',
        role: 'assistant',
        content: '生成到一半被暂停了',
        isPaused: true,
      },
    ];

    el.addEventListener('resume-stream', (event) => {
      const customEvent = event as CustomEvent<{ messageId: string }>;
      onContinue(customEvent.detail.messageId);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const continueBtn = el.shadowRoot?.querySelector('.continue-btn') as HTMLButtonElement;
    expect(continueBtn).toBeTruthy();
    expect(continueBtn.textContent).toContain('继续生成');

    continueBtn.click();
    expect(onContinue).toHaveBeenCalledWith('a-paused-1');
  });

  it('renders assistant toolbar only for the last assistant message and bubbles regenerate', async () => {
    const el = document.createElement('sm-wc-ai-chat-messages') as AiChatMessages;
    const onRegenerate = vi.fn();

    el.messages = [
      { id: 'u1', role: 'user', content: '你好' },
      { id: 'a1', role: 'assistant', content: '第一条助手消息' },
      { id: 'a2', role: 'assistant', content: '最后一条助手消息' },
    ];

    el.addEventListener('regenerate', (event) => {
      const customEvent = event as CustomEvent<{ messageId: string }>;
      onRegenerate(customEvent.detail.messageId);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const toolbars = el.shadowRoot?.querySelectorAll('sm-wc-ai-chat-toolbars');
    expect(toolbars?.length).toBe(1);

    const regenerateButton = toolbars?.item(0)?.shadowRoot?.querySelector(
      '.toolbar-btn--regenerate',
    ) as HTMLButtonElement;
    regenerateButton.click();

    expect(onRegenerate).toHaveBeenCalledWith('a2');
  });
});
