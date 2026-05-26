import { LitElement, css, html, nothing } from "lit";
import { renderMarkdown } from "rehype-lit";
import { customElement, property, state } from "lit/decorators.js";
import remarkGfm from "remark-gfm";
import "../button/button";
import type {
  ChatMessage,
  ContinuePausedMessageDetail,
  JumpToBottomChangeDetail,
} from "./types";
import "../ai-chat-toolbars/ai-chat-toolbars";
import "../ai-chat-actions/ai-chat-actions";

const BOTTOM_VISIBLE_THRESHOLD = 12;

@customElement("sm-wc-ai-chat-messages")
export class AiChatMessages extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      flex: 1;
      min-height: 0;
      color: var(--ai-text);
    }

    .messages-scroll {
      height: 100%;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 0 16px;
    }

    ::-webkit-scrollbar {
      width: 6px;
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

    .messages-inner {
      width: 100%;
      max-width: 800px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .message-row {
      display: flex;
      width: 100%;
    }

    .message-row.user {
      justify-content: flex-end;
    }

    .message-row.assistant {
      justify-content: flex-start;
      flex-direction: column;
      align-items: flex-start;
    }

    .continue-wrap {
      width: 100%;
      margin-top: 8px;
      display: flex;
      justify-content: flex-end;
    }

    .continue-btn::part(button) {
      border: 1px solid var(--sm-ai-action-btn-border);
      background: var(--sm-ai-action-btn-bg);
      color: var(--sm-ai-action-btn-text);
      border-radius: 999px;
      font-size: 13px;
      line-height: 1;
      padding: 8px 14px;
      cursor: pointer;
      transition:
        background-color 0.16s ease,
        border-color 0.16s ease,
        color 0.16s ease;
    }

    .continue-btn:hover::part(button) {
      background: var(--sm-ai-action-btn-hover-bg);
      border-color: var(--sm-ai-action-btn-hover-border);
      color: var(--sm-ai-action-btn-hover-text);
    }

    .bubble {
      padding: 10px 16px;
      line-height: 1.75;
      font-size: 14px;
      word-break: break-word;
      white-space: normal;
      box-sizing: border-box;
    }

    .bubble.user {
      background: var(--ai-user-bg);
      color: var(--ai-user-text);
      white-space: pre-wrap;
      border-radius: 22px;
      max-width: calc(100% - 88px);
      font-size: 16px;
      line-height: 24px;
    }

    .bubble.assistant {
      width: 100%;
      background: var(--ai-assistant-bg);
      color: var(--ai-text);
      border-radius: 8px 20px 20px 20px;
      border: 1px solid var(--ai-border);
    }

    .markdown-body :where(h1, h2, h3, h4, h5, h6) {
      margin: 0 0 8px;
      line-height: 1.3;
      color: inherit;
    }

    .markdown-body h1 {
      font-size: 20px;
    }

    .markdown-body h2 {
      font-size: 18px;
    }

    .markdown-body h3 {
      font-size: 16px;
    }

    .markdown-body p {
      margin: 0 0 8px;
    }

    .markdown-body p:last-child,
    .markdown-body ul:last-child,
    .markdown-body ol:last-child,
    .markdown-body pre:last-child {
      margin-bottom: 0;
    }

    .markdown-body ul,
    .markdown-body ol {
      margin: 0 0 8px 20px;
      padding: 0;
    }

    .markdown-body li + li {
      margin-top: 4px;
    }

    .markdown-body strong {
      font-weight: 700;
    }

    .markdown-body a {
      color: var(--ai-input-focus);
      text-decoration: underline;
    }

    .markdown-body pre {
      margin: 8px 0 0;
      padding: 12px 14px;
      overflow: auto;
      border-radius: 12px;
      background: var(--sm-ai-messages-code-bg);
      border: 1px solid var(--ai-border);
      white-space: pre;
    }

    .markdown-body code {
      padding: 0.15em 0.35em;
      border-radius: 6px;
      background: var(--sm-ai-messages-inline-code-bg);
      font-family:
        ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
        "Liberation Mono", monospace;
      font-size: 0.92em;
    }

    .markdown-body pre code {
      padding: 0;
      background: transparent;
    }

    .typing-row {
      display: flex;
      justify-content: flex-start;
      width: 100%;
    }

    .typing-bubble {
      background: var(--ai-assistant-bg);
      border: 1px solid var(--ai-border);
      border-radius: 8px 20px 20px 20px;
      padding: 10px 16px;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-height: 20px;
    }

    .dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: var(--sm-ai-color-muted);
      animation: blink 1.2s infinite ease-in-out;
    }

    .dot:nth-child(2) {
      animation-delay: 0.15s;
    }

    .dot:nth-child(3) {
      animation-delay: 0.3s;
    }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    @keyframes blink {
      0%,
      80%,
      100% {
        opacity: 0.25;
        transform: translateY(0);
      }
      40% {
        opacity: 1;
        transform: translateY(-2px);
      }
    }

    @media (max-width: 768px) {
      .messages-scroll {
        padding: 0 10px;
      }

      .messages-inner {
        gap: 14px;
      }
    }
  `;

  @property({ attribute: false })
  messages: ChatMessage[] = [];

  @property({ type: Boolean })
  loading = false;

  @state()
  private readonly loadingMessage = "正在输入...";

  @state()
  private showJumpToBottom = false;

  private readonly notifyJumpToBottomChange = (): void => {
    this.dispatchEvent(
      new CustomEvent<JumpToBottomChangeDetail>("jump-to-bottom-change", {
        detail: { showJumpToBottom: this.showJumpToBottom },
        bubbles: true,
        composed: true,
      }),
    );
  };

  private readonly updateJumpToBottomVisibility = (): void => {
    const container =
      this.shadowRoot?.querySelector<HTMLDivElement>(".messages-scroll");

    if (!container) {
      this.showJumpToBottom = false;
      this.notifyJumpToBottomChange();
      return;
    }

    const { scrollTop, scrollHeight, clientHeight } = container;
    const distanceToBottom = scrollHeight - (scrollTop + clientHeight);
    this.showJumpToBottom = distanceToBottom > BOTTOM_VISIBLE_THRESHOLD;
    this.notifyJumpToBottomChange();
  };

  public scrollToBottom(): void {
    requestAnimationFrame(() => {
      const container =
        this.shadowRoot?.querySelector<HTMLDivElement>(".messages-scroll");
      if (!container) {
        return;
      }

      container.scrollTop = container.scrollHeight;
      this.updateJumpToBottomVisibility();
    });
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("messages") || changed.has("loading")) {
      this.scrollToBottom();
    }
  }

  protected firstUpdated(): void {
    this.updateJumpToBottomVisibility();
  }

  private readonly onScroll = (): void => {
    this.updateJumpToBottomVisibility();
  };

  private readonly onResumeStream = (messageId: string): void => {
    this.dispatchEvent(
      new CustomEvent<ContinuePausedMessageDetail>("resume-stream", {
        detail: { messageId },
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    const visibleMessages = this.messages.filter(
      (item) => !(this.loading && item.role === "assistant" && !item.content.trim()),
    );
    const lastAssistantMessage = [...visibleMessages]
      .reverse()
      .find((item) => item.role === "assistant");
    const lastAssistantMessageId = lastAssistantMessage?.id ?? "";

    return html`
      <div class="messages-scroll" aria-live="polite" @scroll=${this.onScroll}>
        <div class="messages-inner">
          ${visibleMessages.map((item) => {
            if (item.role === "user") {
              return html`
                <article class="message-row user">
                  <div class="bubble user">${item.content}</div>
                </article>
              `;
            }

            return html`
              <article class="message-row assistant">
                <div class="bubble assistant markdown-body">
                  ${renderMarkdown(item.content, [remarkGfm])}
                </div>
                ${item.actions?.length
                  ? html`
                      <sm-wc-ai-chat-actions
                        .messageId=${item.id}
                        .actions=${item.actions}
                      ></sm-wc-ai-chat-actions>
                    `
                  : nothing}
                ${item.isPaused
                  ? html`
                      <div class="continue-wrap">
                        <sm-wc-button
                          class="continue-btn"
                          type="default"
                          title="继续生成"
                          aria-label="继续生成"
                          @click=${() => this.onResumeStream(item.id)}
                        >
                          继续生成
                        </sm-wc-button>
                      </div>
                    `
                  : nothing}
                ${item.id === lastAssistantMessageId && !this.loading
                  ? html`
                      <sm-wc-ai-chat-toolbars
                        .messageId=${item.id}
                        .content=${item.content}
                      ></sm-wc-ai-chat-toolbars>
                    `
                  : nothing}
              </article>
            `;
          })}
          ${this.loading
            ? html`
                <article class="typing-row" aria-label=${this.loadingMessage}>
                  <div class="typing-bubble" title=${this.loadingMessage}>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="dot"></span>
                    <span class="sr-only">${this.loadingMessage}</span>
                  </div>
                </article>
              `
            : nothing}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "sm-wc-ai-chat-messages": AiChatMessages;
  }
}
