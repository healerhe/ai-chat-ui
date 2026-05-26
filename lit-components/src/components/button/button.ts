import { css, html, LitElement, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';

export type ButtonType = 'primary' | 'secondary' | 'danger' | 'default';
export type ButtonSize = 'small' | 'medium' | 'large';

@customElement('sm-wc-button')
export class SmWcButton extends LitElement {
  @property({ type: String })
  type: ButtonType = 'default';

  @property({ type: String })
  size: ButtonSize = 'medium';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  loading = false;

  static readonly styles = css`
    :host {
      display: inline-block;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: none;
      border-radius: var(--sm-border-radius, 2px);
      cursor: pointer;
      font-family: inherit;
      transition: all 0.2s ease;
      position: relative;
    }

    button.btn-primary {
      background: var(--sm-color-primary);
      color: var(--sm-color-text-inverse);
    }

    button.btn-primary:hover {
      background: var(--sm-color-primary-hover);
    }

    button.btn-secondary {
      background: var(--sm-color-secondary);
      color: var(--sm-color-text-inverse);
    }

    button.btn-secondary:hover {
      background: var(--sm-color-secondary-hover);
    }

    button.btn-danger {
      background: var(--sm-color-danger);
      color: var(--sm-color-text-inverse);
    }

    button.btn-danger:hover {
      background: var(--sm-color-danger-hover);
    }

    button.btn-default {
      background: var(--sm-color-bg-container);
      color: var(--sm-color-text);
      border: 1px solid var(--sm-color-border);
    }

    button.btn-default:hover {
      border-color: var(--sm-color-primary);
      color: var(--sm-color-primary);
    }

    button.btn-small {
      padding: var(--sm-btn-padding-sm);
      font-size: var(--sm-btn-font-size-sm);
    }

    button.btn-medium {
      padding: var(--sm-btn-padding-md);
      font-size: var(--sm-btn-font-size-md);
    }

    button.btn-large {
      padding: var(--sm-btn-padding-lg);
      font-size: var(--sm-btn-font-size-lg);
    }

    button.btn-disabled,
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    button.btn-loading {
      color: transparent;
    }

    .spinner {
      position: absolute;
      width: 14px;
      height: 14px;
      border: 2px solid currentColor;
      border-top-color: transparent;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    .btn-content {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `;

  render() {
    const classNames = [
      'btn',
      `btn-${this.type}`,
      `btn-${this.size}`,
      this.disabled ? 'btn-disabled' : '',
      this.loading ? 'btn-loading' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <button part="button" class=${classNames} ?disabled=${this.disabled || this.loading}>
        ${this.loading ? html`<span class="spinner"></span>` : nothing}
        <span class="btn-content"><slot></slot></span>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-button': SmWcButton;
  }
}