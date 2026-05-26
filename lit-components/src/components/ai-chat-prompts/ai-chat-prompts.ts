import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import "../button/button";

@customElement("sm-wc-ai-chat-prompts")
export class AiChatPrompts extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
    }

    .prompt-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .prompt {
      display: block;
      width: 100%;
    }

    .prompt::part(button) {
      padding: 12px;
      border: 1px solid var(--sm-ai-welcome-prompt-border);
      border-radius: 10px;
      background: var(--sm-ai-welcome-prompt-bg);
      color: var(--sm-ai-welcome-prompt-text);
      font-size: 14px;
      line-height: 20px;
      text-align: left;
      cursor: pointer;
      box-shadow: var(--sm-ai-welcome-prompt-shadow);
      transition:
        transform 0.2s ease,
        box-shadow 0.2s ease,
        border-color 0.2s ease;
    }

    .prompt:hover::part(button) {
      transform: translateY(-2px);
      border-color: var(--sm-ai-welcome-prompt-hover-border);
      box-shadow: var(--sm-ai-welcome-prompt-hover-shadow);
    }

    @media (max-width: 900px) {
      .prompt-grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  @property({ attribute: false })
  prompts: string[] = [];

  private readonly handleSelect = (prompt: string): void => {
    this.dispatchEvent(
      new CustomEvent<string>("select-prompt", {
        detail: prompt,
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    return html`
      <div class="prompt-grid">
        ${this.prompts.map(
          (prompt) => html`
            <sm-wc-button
              class="prompt"
              type="default"
              @click=${() => this.handleSelect(prompt)}
            >
              ${prompt}
            </sm-wc-button>
          `,
        )}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "sm-wc-ai-chat-prompts": AiChatPrompts;
  }
}
