import { LitElement, css, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { RegenerateDetail } from './types';
import '../icon/icon';
import '../button/button';

@customElement('sm-wc-ai-chat-toolbars')
export class AiChatToolbars extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
    }

    .toolbar {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-top: 8px;
      color: var(--sm-ai-toolbar-text);
    }

    .toolbar-btn {
      display: inline-block;
    }

    .toolbar-btn::part(button) {
      width: 28px;
      height: 28px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: inherit;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color 0.16s ease, color 0.16s ease;
    }

    .toolbar-btn:hover::part(button) {
      background: var(--sm-ai-toolbar-hover-bg);
      color: var(--sm-ai-toolbar-hover-text);
    }

    .toolbar-btn--copied::part(button) {
      color: var(--sm-ai-toolbar-active-text);
    }

    .toolbar-btn sm-wc-icon {
      width: 16px;
      height: 16px;
    }
  `;

  @property({ type: String, attribute: 'message-id' })
  messageId = '';

  @property({ type: String })
  content = '';

  @state()
  private copied = false;

  private readonly onCopy = async (): Promise<void> => {
    if (!this.content.trim()) {
      return;
    }

    await globalThis.navigator?.clipboard?.writeText(this.content);
    this.copied = true;
    globalThis.setTimeout(() => {
      this.copied = false;
    }, 1500);
  };

  private readonly onRegenerate = (): void => {
    const detail: RegenerateDetail = { messageId: this.messageId };
    this.dispatchEvent(
      new CustomEvent<RegenerateDetail>('regenerate', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    return html`
      <div class="toolbar" aria-label="消息操作">
        <sm-wc-button
          class="toolbar-btn toolbar-btn--copy ${this.copied ? 'toolbar-btn--copied' : ''}"
          type="default"
          aria-label=${this.copied ? '已复制' : '复制'}
          title=${this.copied ? '已复制' : '复制'}
          @click=${this.onCopy}
        >
          ${this.copied
            ? html`
                <sm-wc-icon name="check"></sm-wc-icon>
              `
            : html`
                <sm-wc-icon name="copy"></sm-wc-icon>
              `}
        </sm-wc-button>
        <sm-wc-button
          class="toolbar-btn toolbar-btn--regenerate"
          type="default"
          aria-label="重新生成"
          title="重新生成"
          @click=${this.onRegenerate}
        >
          <sm-wc-icon name="regenerate"></sm-wc-icon>
        </sm-wc-button>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-ai-chat-toolbars': AiChatToolbars;
  }
}