import { css, html, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('sm-wc-layout')
export class SmWcLayout extends LitElement {
  @property({ type: Boolean, attribute: 'has-sider', reflect: true })
  hasSider = false;

  static readonly styles = css`
    :host {
      display: block;
      height: 100%;
      box-sizing: border-box;
    }

    .layout {
      display: flex;
      flex-direction: column;
      height: 100%;
      width: 100%;
      box-sizing: border-box;
    }

    :host([has-sider]) .layout {
      flex-direction: row;
    }
  `;

  render() {
    return html`<div class="layout"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-layout': SmWcLayout;
  }
}