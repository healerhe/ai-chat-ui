import { LitElement, css, html } from "lit";
import type { TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../ai-chat-messages/ai-chat-messages";
import "../ai-chat-sender/ai-chat-sender";
import type { ChatMessage } from "../ai-chat-messages/index";

@customElement("sm-wc-ai-chat")
export class AiChat extends LitElement {
  static readonly styles = css`
    :host {
      --ai-bg: var(--sm-ai-color-input-bg);
      --ai-border: var(--sm-ai-color-border);
      --ai-text: var(--sm-ai-color-text);
      --ai-muted: var(--sm-ai-color-muted);
      --ai-user-bg: var(--sm-ai-color-user-bg);
      --ai-user-text: var(--sm-ai-color-user-text);
      --ai-assistant-bg: var(--sm-ai-color-assistant-bg);
      --ai-input-bg: var(--sm-ai-color-input-bg);
      --ai-input-focus: var(--sm-ai-color-input-focus);
      --ai-btn-bg: var(--sm-ai-color-btn-bg);
      --ai-btn-hover: var(--sm-ai-color-btn-hover);
      --ai-btn-disabled: var(--sm-ai-color-btn-disabled);
      display: block;
      height: 100vh;
      color: var(--ai-text);
    }

    .chat-root {
      height: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
    }

    .chat-layout {
      flex: 1;
      min-height: 0;
      display: flex;
      gap: 14px;
      padding: 12px;
      box-sizing: border-box;
    }

    .chat-pane {
      min-width: 0;
      min-height: 0;
      border-radius: 18px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      flex: 1;
      max-width: 800px;
      margin: 0 auto;
    }

    .result-pane {
      display: none;
      flex: 1 1 50%;
      min-width: 0;
      align-items: flex-end;
      padding-bottom: 8px;
      box-sizing: border-box;
    }

    .chat-layout.with-result .chat-pane,
    .chat-layout.with-result .result-pane {
      flex: 1 1 50%;
      max-width: none;
      margin: 0;
    }

    .chat-layout.with-result .result-pane {
      display: flex;
      margin-bottom: 20px;
    }

    .result-pane ::slotted(*) {
      width: 100%;
      height: 60%;
    }

    .welcome-slot-wrap {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      padding: 0 16px;
    }

    .welcome-slot-inner {
      width: 100%;
      max-width: 980px;
      margin: 72px auto 0;
      display: block;
    }

    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
      border-radius: 999px;
    }

    ::-webkit-scrollbar-track {
      background: transparent;
      border-radius: 999px;
    }

    ::-webkit-scrollbar-thumb {
      border-radius: 999px;
      background: var(--sm-ai-messages-scrollbar-thumb);
      border: 1px solid var(--sm-ai-messages-scrollbar-thumb-border);
      box-shadow: var(--sm-ai-messages-scrollbar-thumb-inset);
    }

    ::-webkit-scrollbar-thumb:hover {
      border-radius: 999px;
      background: var(--sm-ai-messages-scrollbar-thumb-hover);
      box-shadow: var(--sm-ai-messages-scrollbar-thumb-hover-shadow);
    }

    @media (max-width: 768px) {
      .chat-layout {
        padding: 10px;
      }

      .chat-layout.with-result {
        flex-direction: column;
        gap: 10px;
      }

      .chat-layout.with-result .chat-pane,
      .chat-layout.with-result .result-pane {
        flex: 1 1 auto;
      }

      .chat-layout.with-result .result-pane {
        padding-bottom: 0;
        margin-bottom: 20px;
      }

      .result-pane ::slotted(*) {
        height: min(240px, 34vh);
      }

      .welcome-slot-wrap {
        padding: 0 10px;
      }

      .welcome-slot-inner {
        margin-top: 40px;
      }
    }
  `;

  @property({ attribute: false })
  messages: ChatMessage[] = [];

  @property({ type: Boolean })
  loading = false;

  @property({ type: String, attribute: "conversation-id" })
  conversationId = "";

  @property({ type: String })
  placeholder = "请输入...";

  @property({ type: Boolean })
  showResult = false;

  @state()
  private showJumpToBottom = false;

  private get hasConversation(): boolean {
    return this.conversationId.trim().length > 0;
  }

  private readonly onJumpToBottomChange = (event: Event): void => {
    const customEvent = event as CustomEvent<{ showJumpToBottom: boolean }>;
    this.showJumpToBottom = customEvent.detail?.showJumpToBottom ?? false;
  };

  private readonly onJumpToBottom = (): void => {
    const messagesElement = this.renderRoot?.querySelector(
      "sm-wc-ai-chat-messages",
    ) as (HTMLElement & { scrollToBottom?: () => void }) | null;

    messagesElement?.scrollToBottom?.();
  };

  private renderSender(): TemplateResult {
    return html`
      <sm-wc-ai-chat-sender
        .loading=${this.loading}
        .placeholder=${this.placeholder}
        .showJumpToBottom=${this.showJumpToBottom}
        @jump-to-bottom=${this.onJumpToBottom}
      ></sm-wc-ai-chat-sender>
    `;
  }

  private renderSessionLayout(showResultPanel: boolean): TemplateResult {
    const layoutClass = showResultPanel
      ? "chat-layout with-result"
      : "chat-layout";
    const resultPane = showResultPanel
      ? html`
          <section class="result-pane" aria-label="结果区域">
            <slot name="result"></slot>
          </section>
        `
      : html``;

    return html`
      <div class=${layoutClass}>
        <section class="chat-pane" aria-label="对话区域">
          <sm-wc-ai-chat-messages
            .messages=${this.messages}
            .loading=${this.loading}
            @jump-to-bottom-change=${this.onJumpToBottomChange}
          ></sm-wc-ai-chat-messages>

          ${this.renderSender()}
        </section>

        ${resultPane}
      </div>
    `;
  }

  private renderWelcomeLayout(): TemplateResult {
    return html`
      <section class="chat-pane" aria-label="对话区域">
        <div class="welcome-slot-wrap">
          <div class="welcome-slot-inner">
            <slot name="welcome"></slot>
          </div>
        </div>
        ${this.renderSender()}
        <section></section>
      </section>
    `;
  }

  render() {
    const content = this.hasConversation
      ? this.renderSessionLayout(this.showResult)
      : this.renderWelcomeLayout();

    return html` <section class="chat-root">${content}</section> `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "sm-wc-ai-chat": AiChat;
  }
}
