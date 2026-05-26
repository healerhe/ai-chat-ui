import { describe, expect, it, vi } from 'vitest';
import './ai-chat-prompts';
import type { AiChatPrompts } from './ai-chat-prompts';

describe('sm-wc-ai-chat-prompts', () => {
  it('renders prompt buttons', async () => {
    const el = document.createElement('sm-wc-ai-chat-prompts') as AiChatPrompts;
    el.prompts = ['创建中国河流分布地图', '创建江苏省人口热力地图'];

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelectorAll('.prompt').length).toBe(2);
  });

  it('emits select-prompt when prompt clicked', async () => {
    const el = document.createElement('sm-wc-ai-chat-prompts') as AiChatPrompts;
    el.prompts = ['创建全国高铁线路示意地图'];

    const onSelect = vi.fn();
    el.addEventListener('select-prompt', (event) => {
      const customEvent = event as CustomEvent<string>;
      onSelect(customEvent.detail);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const button = el.shadowRoot?.querySelector('.prompt') as HTMLButtonElement;
    button.click();

    expect(onSelect).toHaveBeenCalledWith('创建全国高铁线路示意地图');
  });
});
