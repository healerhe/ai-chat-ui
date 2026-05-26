import { describe, expect, it, vi } from 'vitest';
import './ai-chat-toolbars';
import type { AiChatToolbars } from './ai-chat-toolbars';

describe('sm-wc-ai-chat-toolbars', () => {
  it('copies assistant content to clipboard', async () => {
    const el = document.createElement('sm-wc-ai-chat-toolbars') as AiChatToolbars;
    const writeText = vi.fn().mockResolvedValue(undefined);

    Object.defineProperty(globalThis, 'navigator', {
      value: {
        clipboard: {
          writeText,
        },
      },
      configurable: true,
    });

    el.content = '需要复制的内容';
    document.body.appendChild(el);
    await el.updateComplete;

    const copyButton = el.shadowRoot?.querySelector('.toolbar-btn--copy') as HTMLButtonElement;
    copyButton.click();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith('需要复制的内容');
  });

  it('emits regenerate event with message id', async () => {
    const el = document.createElement('sm-wc-ai-chat-toolbars') as AiChatToolbars;
    const onRegenerate = vi.fn();

    el.messageId = 'assistant-1';
    el.addEventListener('regenerate', event => {
      const customEvent = event as CustomEvent<{ messageId: string }>;
      onRegenerate(customEvent.detail.messageId);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const regenerateButton = el.shadowRoot?.querySelector('.toolbar-btn--regenerate') as HTMLButtonElement;
    regenerateButton.click();

    expect(onRegenerate).toHaveBeenCalledWith('assistant-1');
  });
});