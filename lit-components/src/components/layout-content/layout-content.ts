import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('sm-wc-layout-content')
export class SmWcLayoutContent extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      height: 100%;
      box-sizing: border-box;
    }

    .layout-content {
      flex: 1;
      height: 100%;
      overflow: auto;
      box-sizing: border-box;
    }
  `;

  render() {
    return html`<div class="layout-content"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-layout-content': SmWcLayoutContent;
  }
}