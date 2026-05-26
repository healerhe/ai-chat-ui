import { css, html, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('sm-wc-layout-header')
export class SmWcLayoutHeader extends LitElement {
  @property({ type: String })
  height = '54px';

  static styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      width: 100%;
    }

    .layout-header {
      width: 100%;
      display: flex;
      align-items: center;
      padding: 0 var(--sm-padding-lg);
      background: var(--sm-color-bg);
      color: var(--sm-color-text);
      box-sizing: border-box;
    }
  `;

  render() {
    return html`
      <div class="layout-header" style=${`height: ${this.height}; line-height: ${this.height};`}>
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-layout-header': SmWcLayoutHeader;
  }
}