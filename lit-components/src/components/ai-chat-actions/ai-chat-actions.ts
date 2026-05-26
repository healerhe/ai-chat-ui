import { LitElement, css, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { MessageAction } from './types';
import '../button/button';

export interface QuickActionClickDetail {
  messageId: string;
  action: MessageAction;
}

@customElement('sm-wc-ai-chat-actions')
export class AiChatActions extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .actions {
      margin-top: 8px;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .action-btn::part(button) {
      border: 1px solid var(--sm-ai-action-btn-border);
      background: var(--sm-ai-action-btn-bg);
      color: var(--sm-ai-action-btn-text);
      border-radius: 999px;
      font-size: 12px;
      line-height: 1;
      padding: 8px 12px;
      cursor: pointer;
      transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
    }

    .action-btn:hover::part(button) {
      background: var(--sm-ai-action-btn-hover-bg);
      border-color: var(--sm-ai-action-btn-hover-border);
      color: var(--sm-ai-action-btn-hover-text);
    }
  `;

  @property({ type: String })
  messageId = '';

  @property({ attribute: false })
  actions: MessageAction[] = [];

  private readonly handleClick = (action: MessageAction): void => {
    this.dispatchEvent(
      new CustomEvent<QuickActionClickDetail>('message-action', {
        detail: {
          messageId: this.messageId,
          action,
        },
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    if (!this.actions.length) {
      return '';
    }

    return html`
      <div class="actions" role="group" aria-label="消息操作">
        ${this.actions.map(
          action => html`
            <sm-wc-button class="action-btn" type="default" @click=${() => this.handleClick(action)}>
              ${action.label}
            </sm-wc-button>
          `,
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-ai-chat-actions': AiChatActions;
  }
}