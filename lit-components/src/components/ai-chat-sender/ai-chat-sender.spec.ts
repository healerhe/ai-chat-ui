import { describe, expect, it, vi } from 'vitest';
import './ai-chat-sender';
import type { AiChatSender } from './ai-chat-sender';

describe('sm-wc-ai-chat-sender', () => {
  it('emits send-message when user sends text', async () => {
    const el = document.createElement('sm-wc-ai-chat-sender') as AiChatSender;
    const onSend = vi.fn();

    el.addEventListener('send-message', (event) => {
      const customEvent = event as CustomEvent<{ message: string }>;
      onSend(customEvent.detail.message);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('.input') as HTMLTextAreaElement;
    input.value = '你好';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    const sendButton = el.shadowRoot?.querySelector('.send-btn') as HTMLButtonElement;
    sendButton.click();

    expect(onSend).toHaveBeenCalledWith('你好');
  });

  it('shows jump button when showJumpToBottom=true', async () => {
    const el = document.createElement('sm-wc-ai-chat-sender') as AiChatSender;
    el.showJumpToBottom = true;

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.jump-to-bottom-btn')).toBeTruthy();
  });

  it('emits stop when loading and send button clicked', async () => {
    const el = document.createElement('sm-wc-ai-chat-sender') as AiChatSender;
    const onPause = vi.fn();

    el.loading = true;
    el.addEventListener('stop', onPause);

    document.body.appendChild(el);
    await el.updateComplete;

    const sendButton = el.shadowRoot?.querySelector('.send-btn') as HTMLButtonElement;
    sendButton.click();

    expect(onPause).toHaveBeenCalled();
  });
});
