import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("sm-wc-ai-chat-welcome")
export class AiChatWelcome extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      color: var(--sm-ai-welcome-text);
    }

    .welcome-state {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .welcome-state__hero {
      position: relative;
      padding: 12px 18px;
      border-radius: 28px;
      background: var(--sm-ai-welcome-hero-bg);
      border: 1px solid var(--sm-ai-welcome-hero-border);
      box-shadow: var(--sm-ai-welcome-hero-shadow);
      backdrop-filter: blur(18px);
      overflow: hidden;
    }

    .welcome-state__hero::before {
      content: "";
      position: absolute;
      inset: 0;
      background: var(--sm-ai-welcome-hero-overlay);
      pointer-events: none;
    }

    .welcome-state__banner {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: 140px minmax(0, 1fr) 140px;
      align-items: center;
      gap: 10px;
      min-height: 104px;
      padding: 0 6px;
    }

    .welcome-state__title {
      margin: 0;
      font-size: clamp(26px, 3vw, 38px);
      line-height: 1.06;
      color: var(--sm-ai-welcome-text);
      letter-spacing: 0.02em;
    }

    .welcome-state__title-prefix {
      font-size: 0.92em;
      font-weight: 700;
    }

    .welcome-state__title-brand {
      margin-top: 4px;
      font-weight: 800;
      background: var(--sm-ai-welcome-title-gradient);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      text-shadow: var(--sm-ai-welcome-title-shadow);
    }

    .welcome-state__description {
      margin: 12px 0 0;
      max-width: 720px;
      font-size: 14px;
      line-height: 20px;
      color: var(--sm-ai-welcome-desc);
    }

    .welcome-state__logo {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .welcome-state__logo svg {
      width: 112px;
      height: 112px;
      filter: var(--sm-ai-welcome-logo-shadow);
    }

    .welcome-state__logo--left {
      justify-self: start;
    }

    .welcome-state__logo--right {
      justify-self: end;
    }

    @media (max-width: 900px) {
      .welcome-state__hero {
        padding: 10px 12px;
        border-radius: 24px;
      }

      .welcome-state__banner {
        grid-template-columns: 1fr;
        gap: 14px;
        min-height: auto;
      }

      .welcome-state__logo--left,
      .welcome-state__logo--right {
        justify-self: center;
      }

      .welcome-state__logo svg {
        width: 92px;
        height: 92px;
      }

      .welcome-state__copy {
        text-align: center;
      }
    }
  `;

  @property({ type: String })
  logo = "";

  @property({ type: String })
  title = "";

  @property({ type: String })
  description = "";

  private renderLogo() {
    const hasLogoSlot = this.querySelector('[slot="logo"]') !== null;
    if (hasLogoSlot) {
      return html`<slot name="logo"></slot>`;
    }

    return html`<img
      src=${this.logo ?? ""}
      alt="logo"
    />`;
  }

  render() {
    return html`
      <section class="welcome-state">
        <div class="welcome-state__hero">
          <div class="welcome-state__banner">
            <div
              class="welcome-state__logo welcome-state__logo--left"
              aria-hidden="true"
            >
              ${this.renderLogo()}
            </div>

            <div class="welcome-state__copy">
              <h1 class="welcome-state__title">
                <span class="welcome-state__title-prefix">欢迎使用</span>
                <span class="welcome-state__title-brand">${this.title}</span>
              </h1>
              <p class="welcome-state__description">${this.description}</p>
            </div>

            <div
              class="welcome-state__logo welcome-state__logo--right"
              aria-hidden="true"
            >
              <svg viewBox="0 0 120 120" fill="none">
                <defs>
                  <linearGradient id="aiGlow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#6dd5ff" />
                    <stop offset="50%" stop-color="#3d8bff" />
                    <stop offset="100%" stop-color="#8b5cf6" />
                  </linearGradient>
                </defs>
                <rect
                  x="23"
                  y="26"
                  width="58"
                  height="58"
                  rx="14"
                  fill="url(#aiGlow)"
                  opacity="0.18"
                />
                <path
                  d="M32 78 48 38l16 40"
                  stroke="url(#aiGlow)"
                  stroke-width="7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M42 63h19"
                  stroke="url(#aiGlow)"
                  stroke-width="7"
                  stroke-linecap="round"
                />
                <path
                  d="M66 80 82 40l16 40"
                  stroke="url(#aiGlow)"
                  stroke-width="7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle
                  cx="84"
                  cy="62"
                  r="19"
                  fill="url(#aiGlow)"
                  opacity="0.2"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "sm-wc-ai-chat-welcome": AiChatWelcome;
  }
}
