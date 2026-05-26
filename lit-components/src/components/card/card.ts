import { css, html, LitElement, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('sm-wc-card')
export class SmWcCard extends LitElement {
  @property({ type: String })
  heading = '';

  @property({ type: String })
  subheading = '';

  @property({ type: String })
  width = '300px';

  @property({ type: Boolean, reflect: true })
  shadow = true;

  @property({ type: Boolean, reflect: true })
  hoverable = false;

  static readonly styles = css`
    :host {
      display: block;
    }

    .card {
      background: var(--sm-color-bg-container);
      border-radius: var(--sm-border-radius-lg, 4px);
      overflow: hidden;
      transition: all 0.3s ease;
    }

    .card-shadow {
      box-shadow: var(--sm-box-shadow);
    }

    .card-hoverable:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      transform: translateY(-2px);
    }

    .card-header {
      padding: var(--sm-padding);
      border-bottom: 1px solid var(--sm-color-border-secondary);
    }

    .card-title {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--sm-color-text);
    }

    .card-subtitle {
      margin: 4px 0 0;
      font-size: 12px;
      color: var(--sm-color-text-secondary);
    }

    .card-body {
      padding: var(--sm-padding);
    }

    .card-footer {
      padding: 12px 16px;
      background: var(--sm-color-bg-layout);
      border-top: 1px solid var(--sm-color-border-secondary);
    }
  `;

  render() {
    const classNames = [
      'card',
      this.shadow ? 'card-shadow' : '',
      this.hoverable ? 'card-hoverable' : '',
    ]
      .filter(Boolean)
      .join(' ');
    const subtitleTemplate = this.subheading
      ? html`<p class="card-subtitle">${this.subheading}</p>`
      : nothing;

    return html`
      <div class=${classNames} style=${`width: ${this.width};`}>
        ${this.heading
          ? html`
              <div class="card-header">
                <h3 class="card-title">${this.heading}</h3>
                ${subtitleTemplate}
              </div>
            `
          : nothing}
        <div class="card-body"><slot></slot></div>
        <div class="card-footer"><slot name="footer"></slot></div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-card': SmWcCard;
  }
}