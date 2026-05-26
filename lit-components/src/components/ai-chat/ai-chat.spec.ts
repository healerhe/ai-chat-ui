import { describe, expect, it } from 'vitest';
import '../ai-chat-messages/ai-chat-messages';
import '../ai-chat-sender/ai-chat-sender';
import '../ai-chat-welcome/ai-chat-welcome';
import './ai-chat';
import type { ChatMessage } from '../ai-chat-messages/index';
import type { AiChat } from './ai-chat';

describe('sm-wc-ai-chat', () => {
  it('renders welcome slot when conversationId is empty', async () => {
    const el = document.createElement('sm-wc-ai-chat') as AiChat;
    const slotNode = document.createElement('div');
    slotNode.setAttribute('slot', 'welcome');
    slotNode.textContent = 'welcome';
    el.appendChild(slotNode);

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.welcome-slot-wrap')).toBeTruthy();
    expect(el.shadowRoot?.querySelector('sm-wc-ai-chat-messages')).toBeFalsy();
  });

  it('renders messages area when conversationId exists', async () => {
    const el = document.createElement('sm-wc-ai-chat') as AiChat;
    el.conversationId = 'conversation-1';
    const messages: ChatMessage[] = [
      { id: 'a1', role: 'assistant', content: 'hello' },
    ];
    el.messages = messages;

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('sm-wc-ai-chat-messages')).toBeTruthy();
    expect(el.shadowRoot?.querySelector('.welcome-slot-wrap')).toBeFalsy();
  });
});
