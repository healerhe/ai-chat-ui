import { describe, expect, it } from 'vitest';
import './ai-chat-welcome';
import type { AiChatWelcome } from './ai-chat-welcome';

describe('sm-wc-ai-chat-welcome', () => {
  it('renders title and description', async () => {
    const el = document.createElement('sm-wc-ai-chat-welcome') as AiChatWelcome;
    el.title = 'WebXPro';
    el.description = '一句话智能制图助手';

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.welcome-state__title-brand')?.textContent).toContain('WebXPro');
    expect(el.shadowRoot?.querySelector('.welcome-state__description')?.textContent).toContain('一句话智能制图助手');
  });

  it('renders right logo svg by default', async () => {
    const el = document.createElement('sm-wc-ai-chat-welcome') as AiChatWelcome;

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.welcome-state__logo--right svg')).toBeTruthy();
  });
});
