import { describe, expect, it, vi } from 'vitest';
import './ai-chat-actions';
import type { AiChatActions } from './ai-chat-actions';
import type { MessageAction } from '.';

describe('sm-wc-ai-chat-actions', () => {
  it('renders action buttons', async () => {
    const el = document.createElement('sm-wc-ai-chat-actions') as AiChatActions;
    const actions: MessageAction[] = [
      { id: 'view-result', label: '查看结果', type: 'view-result' },
      { id: 'view-map', label: '查看地图', type: 'view-map' },
    ];

    el.messageId = 'message-1';
    el.actions = actions;

    document.body.appendChild(el);
    await el.updateComplete;

    const buttons = el.shadowRoot?.querySelectorAll('.action-btn');
    expect(buttons?.length).toBe(2);
    expect(buttons?.item(0)?.textContent).toContain('查看结果');
    expect(buttons?.item(1)?.textContent).toContain('查看地图');
  });

  it('emits message-action when an action button is clicked', async () => {
    const el = document.createElement('sm-wc-ai-chat-actions') as AiChatActions;
    const onAction = vi.fn();
    const action: MessageAction = { id: 'view-result', label: '查看结果', type: 'view-result' };

    el.messageId = 'message-2';
    el.actions = [action];

    el.addEventListener('message-action', event => {
      const customEvent = event as CustomEvent<{ messageId: string; action: MessageAction }>;
      onAction(customEvent.detail);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const button = el.shadowRoot?.querySelector('.action-btn') as HTMLButtonElement;
    button.click();

    expect(onAction).toHaveBeenCalledWith({
      messageId: 'message-2',
      action,
    });
  });
});