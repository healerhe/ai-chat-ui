import { LitElement, css, html } from "lit";
import { customElement, property, query, state } from "lit/decorators.js";
import "../icon/icon";
import "../button/button";

@customElement("sm-wc-ai-chat-sender")
export class AiChatSender extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      color: var(--ai-text);
    }

    .sender-wrap {
      background: transparent;
      padding-top: 24px;
    }

    .jump-to-bottom-row {
      width: 100%;
      display: flex;
      justify-content: center;
      margin: 0 0 12px;
    }

    .jump-to-bottom-btn::part(button) {
      width: 32px;
      height: 32px;
      border: 1px solid var(--ai-border);
      border-radius: 999px;
      background: var(--sm-ai-panel-bg);
      color: var(--ai-text);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: var(--sm-ai-sender-jump-shadow);
      transition:
        transform 0.2s ease,
        box-shadow 0.2s ease,
        background-color 0.2s ease;
    }

    .jump-to-bottom-icon {
      width: 14px;
      height: 14px;
      display: block;
      flex: 0 0 auto;
    }

    .jump-to-bottom-btn:hover::part(button) {
      transform: translateY(-1px);
      background: var(--sm-ai-panel-btn-hover-bg);
      box-shadow: var(--sm-ai-sender-jump-hover-shadow);
    }

    .jump-to-bottom-btn:active::part(button) {
      transform: translateY(0);
      box-shadow: var(--sm-ai-sender-jump-shadow);
    }

    .sender-inner {
      position: relative;
      display: flex;
      flex-direction: row;
      align-items: flex-end;
      gap: 12px;
      background: var(--sm-ai-sender-surface-bg);
      border: 1px solid var(--sm-ai-sender-surface-border);
      border-radius: 22px;
      box-shadow: var(--sm-ai-sender-surface-shadow);
      padding: 16px;
      isolation: isolate;
    }

    .sender-row {
      display: flex;
      align-items: flex-end;
      gap: 10px;
      flex: 1;
      min-height: 88px;
    }

    .input-wrap {
      flex: 1;
      display: flex;
      align-items: stretch;
    }

    .input {
      flex: 1;
      min-height: 88px;
      max-height: 220px;
      border: none;
      border-radius: 18px;
      background: transparent;
      color: var(--ai-text);
      font: inherit;
      line-height: 1.5;
      resize: none;
      outline: none;
      box-sizing: border-box;
      transition:
        border-color 0.2s ease,
        box-shadow 0.2s ease;
    }

    .input:focus {
      box-shadow: none;
    }

    .input:disabled {
      cursor: not-allowed;
      color: var(--sm-ai-sender-input-disabled);
    }

    .send-btn::part(button) {
      height: 32px;
      width: 32px;
      border: none;
      border-radius: 50%;
      background: var(--ai-btn-bg);
      color: var(--sm-ai-sender-send-text);
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .send-icon {
      width: 16px;
      height: 16px;
      display: block;
      flex: 0 0 auto;
      transform: translateY(-0.5px);
    }

    .send-icon--stop {
      color: var(--sm-ai-sender-icon-bg);
    }

    .send-btn:not([disabled]):hover::part(button) {
      background: var(--ai-btn-hover);
    }

    .send-btn[disabled]::part(button) {
      background: var(--ai-btn-disabled);
      cursor: not-allowed;
    }

    .disclaimer {
      margin: 8px auto 0;
      max-width: 800px;
      font-size: 12px;
      color: var(--ai-muted);
      text-align: center;
    }

    @media (max-width: 768px) {
      .sender-inner {
        flex-direction: column;
        align-items: stretch;
        padding: 14px;
        border-radius: 20px;
      }

      .sender-row {
        width: 100%;
        min-height: 100px;
      }

      .input {
        min-height: 100px;
      }

      .send-btn {
        align-self: flex-end;
      }

      .disclaimer {
        text-align: left;
        margin-top: 8px;
      }
    }

    @keyframes loading-border-flicker {
      0%,
      100% {
        border-color: var(--sm-ai-sender-loading-border-base);
        box-shadow:
          var(--sm-ai-sender-surface-shadow),
          var(--sm-ai-sender-loading-ring-shadow);
      }

      50% {
        border-color: var(--sm-ai-sender-loading-border-active);
        box-shadow:
          var(--sm-ai-sender-surface-shadow),
          var(--sm-ai-sender-loading-ring-shadow),
          var(--sm-ai-sender-loading-pulse-glow);
      }
    }
  `;

  @property({ type: Boolean })
  loading = false;

  @property({ type: String })
  placeholder = "请输入...";

  @property({ type: Boolean })
  showJumpToBottom = false;

  @state()
  private draftMessage = "";

  @query(".input")
  private readonly inputElement?: HTMLTextAreaElement;

  protected firstUpdated(): void {
    this.resizeInput();
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has("draftMessage")) {
      this.resizeInput();
    }
  }

  private readonly onInput = (event: Event): void => {
    const target = event.currentTarget as HTMLTextAreaElement;
    this.draftMessage = target.value;
  };

  private readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.key !== "Enter" || event.shiftKey) {
      return;
    }

    event.preventDefault();
    void this.handleSend();
  };

  private async handleSend(): Promise<void> {
    const content = this.draftMessage.trim();
    if (!content || this.loading) {
      return;
    }

    this.dispatchEvent(
      new CustomEvent("send-message", {
        detail: { message: content },
        bubbles: true,
        composed: true,
      }),
    );

    this.draftMessage = "";
    await this.updateComplete;
    this.inputElement?.focus();
  }

  private readonly onSendButtonClick = (): void => {
    if (this.loading) {
      this.dispatchEvent(
        new CustomEvent("stop", {
          bubbles: true,
          composed: true,
        }),
      );
      return;
    }

    void this.handleSend();
  };

  private resizeInput(): void {
    if (!this.inputElement) {
      return;
    }

    this.inputElement.style.height = "auto";
    const nextHeight = Math.min(this.inputElement.scrollHeight, 180);
    this.inputElement.style.height = `${Math.max(nextHeight, 44)}px`;
  }

  render() {
    return html`
      <div class="sender-wrap">
        ${this.showJumpToBottom
          ? html`
              <div class="jump-to-bottom-row">
                <sm-wc-button
                  class="jump-to-bottom-btn"
                  type="default"
                  aria-label="滚动到底部"
                  title="滚动到底部"
                  @click=${() =>
                    this.dispatchEvent(
                      new CustomEvent("jump-to-bottom", {
                        bubbles: true,
                        composed: true,
                      }),
                    )}
                >
                  <sm-wc-icon
                    class="jump-to-bottom-icon"
                    name="chevron-down"
                    .size=${14}
                  ></sm-wc-icon>
                </sm-wc-button>
              </div>
            `
          : null}
        <div class="sender-inner">
          <div class="sender-row">
            <div class="input-wrap">
              <textarea
                class="input"
                .value=${this.draftMessage}
                ?disabled=${this.loading}
                @input=${this.onInput}
                @keydown=${this.onKeydown}
                rows="1"
                placeholder=${this.placeholder}
              ></textarea>
            </div>
            <sm-wc-button
              class="send-btn"
              type="default"
              ?disabled=${!this.loading && !this.draftMessage.trim()}
              @click=${this.onSendButtonClick}
            >
              ${this.loading
                ? html`
                    <sm-wc-icon
                      class="send-icon send-icon--stop"
                      name="stop"
                    ></sm-wc-icon>
                  `
                : html`
                    <sm-wc-icon
                      class="send-icon"
                      name="arrow-up"
                    ></sm-wc-icon>
                  `}
            </sm-wc-button>
          </div>
        </div>
        <p class="disclaimer">AI 生成内容仅供参考</p>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "sm-wc-ai-chat-sender": AiChatSender;
  }
}
