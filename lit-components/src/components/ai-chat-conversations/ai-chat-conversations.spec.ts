import { describe, expect, it, vi } from 'vitest';
import './ai-chat-conversations';
import type { AiChatSessionSidebar } from './ai-chat-conversations';
import type { ChatConversation, SwitchConversationDetail } from './types';

describe('sm-wc-ai-chat-conversations', () => {
  it('renders grouped conversations', async () => {
    const el = document.createElement('sm-wc-ai-chat-conversations') as AiChatSessionSidebar;
    const now = Date.now();
    const conversations: ChatConversation[] = [
      { id: 'c1', title: '今天会话', updatedAt: now },
      { id: 'c2', title: '历史会话', updatedAt: now - 40 * 86400000 },
    ];

    el.conversations = conversations;
    el.activeConversationId = 'c1';

    document.body.appendChild(el);
    await el.updateComplete;

    const groupTitles = Array.from(el.shadowRoot?.querySelectorAll('.conversation-group-title') ?? []).map(
      item => item.textContent?.trim(),
    );

    expect(groupTitles.length).toBeGreaterThanOrEqual(1);
    expect(groupTitles[0]).toBeTruthy();
    expect(el.shadowRoot?.querySelectorAll('.conversation-item').length).toBe(2);
    expect(el.shadowRoot?.querySelector('.conversation-item--active')).toBeTruthy();
  });

  it('emits switch-conversation event with conversationId', async () => {
    const el = document.createElement('sm-wc-ai-chat-conversations') as AiChatSessionSidebar;
    const onSwitch = vi.fn();

    el.conversations = [{ id: 'c1', title: '会话1', updatedAt: Date.now() }];
    el.addEventListener('change', event => {
      const customEvent = event as CustomEvent<SwitchConversationDetail>;
      onSwitch(customEvent.detail.conversationId);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const button = el.shadowRoot?.querySelector('.conversation-item-main') as HTMLButtonElement;
    button.click();

    expect(onSwitch).toHaveBeenCalledWith('c1');
  });

  it('emits create-session event', async () => {
    const el = document.createElement('sm-wc-ai-chat-conversations') as AiChatSessionSidebar;
    const onCreate = vi.fn();

    el.addEventListener('create', onCreate);

    document.body.appendChild(el);
    await el.updateComplete;

    const button = el.shadowRoot?.querySelector('.conversation-create-btn') as HTMLButtonElement;
    button.click();

    expect(onCreate).toHaveBeenCalled();
  });

  it('emits rename-conversation and delete-conversation from dropdown menu', async () => {
    const el = document.createElement('sm-wc-ai-chat-conversations') as AiChatSessionSidebar;
    const onRename = vi.fn();
    const onDelete = vi.fn();

    el.conversations = [{ id: 'c1', title: '会话1', updatedAt: Date.now() }];
    el.activeConversationId = 'c1';

    el.addEventListener('rename', event => {
      const customEvent = event as CustomEvent<{ conversationId: string; title: string }>;
      onRename(customEvent.detail);
    });

    el.addEventListener('delete', event => {
      const customEvent = event as CustomEvent<{ conversationId: string }>;
      onDelete(customEvent.detail);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const menuTrigger = el.shadowRoot?.querySelector('.conversation-item-more') as HTMLButtonElement;
    menuTrigger.click();
    await el.updateComplete;

    const renameButton = el.shadowRoot?.querySelector('.conversation-item-menu-btn') as HTMLButtonElement;
    renameButton.click();

    expect(onRename).toHaveBeenCalledWith({
      conversationId: 'c1',
      title: '会话1',
    });

    menuTrigger.click();
    await el.updateComplete;

    const deleteButton = el.shadowRoot?.querySelector(
      '.conversation-item-menu-btn--danger',
    ) as HTMLButtonElement;
    deleteButton.click();

    expect(onDelete).toHaveBeenCalledWith({
      conversationId: 'c1',
    });
  });
});
