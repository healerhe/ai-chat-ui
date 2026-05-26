import { css, html, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('sm-wc-layout-footer')
export class SmWcLayoutFooter extends LitElement {
  @property({ type: String })
  height = '54px';

  static readonly styles = css`
    :host {
      display: block;
      box-sizing: border-box;
    }

    .layout-footer {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0 var(--sm-padding-lg);
      width: 100%;
      box-sizing: border-box;
    }
  `;

  render() {
    return html`
      <div class="layout-footer" style=${`height: ${this.height}; line-height: ${this.height};`}>
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-layout-footer': SmWcLayoutFooter;
  }
}