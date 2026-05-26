import { css, html, LitElement } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';

@customElement('sm-wc-layout-sider')
export class SmWcLayoutSider extends LitElement {
  @property({ type: String })
  width = '200px';

  @property({ type: Number, attribute: 'collapsed-width' })
  collapsedWidth = 80;

  @property({ type: Boolean, reflect: true })
  collapsible = false;

  @property({ type: Boolean, reflect: true })
  collapsed = false;

  @property({ type: Boolean, attribute: 'reverse-arrow', reflect: true })
  reverseArrow = false;

  @state()
  private isHidden = false;

  static readonly styles = css`
    :host {
      display: block;
      height: 100%;
      transition: width 0.2s;
      background: var(--sm-color-bg-container);
      overflow: hidden;
      box-sizing: border-box;
    }

    :host([collapsed]) {
      width: var(--collapsed-width, 80px);
    }

    .layout-sider {
      height: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
    }

    .layout-sider-content {
      flex: 1;
      overflow: auto;
    }

    .layout-sider-trigger {
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      cursor: pointer;
      user-select: none;
      flex-shrink: 0;
    }

    .layout-sider-arrow {
      font-size: 16px;
      color: var(--sm-color-text-secondary);
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('resize', this.handleResize);
    this.handleResize();
  }

  disconnectedCallback(): void {
    window.removeEventListener('resize', this.handleResize);
    super.disconnectedCallback();
  }

  protected updated(changed: Map<string, unknown>): void {
    if (changed.has('collapsed')) {
      this.dispatchEvent(
        new CustomEvent<boolean>('collapse', {
          detail: this.collapsed,
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  private toggleCollapse() {
    if (this.collapsible) {
      this.collapsed = !this.collapsed;
    }
  }

  private readonly handleResize = () => {
    const viewportWidth = window.innerWidth;
    if (viewportWidth < 768 && !this.isHidden) {
      this.isHidden = true;
      this.collapsed = true;
      this.dispatchEvent(
        new CustomEvent<boolean>('breakpoint', {
          detail: true,
          bubbles: true,
          composed: true,
        }),
      );
      return;
    }

    if (viewportWidth >= 768 && this.isHidden) {
      this.isHidden = false;
      this.collapsed = false;
      this.dispatchEvent(
        new CustomEvent<boolean>('breakpoint', {
          detail: false,
          bubbles: true,
          composed: true,
        }),
      );
    }
  };

  render() {
    let triggerIcon: '<' | '>';
    if (this.collapsed) {
      triggerIcon = this.reverseArrow ? '<' : '>';
    } else {
      triggerIcon = this.reverseArrow ? '>' : '<';
    }
    const activeWidth = this.collapsed ? `${this.collapsedWidth}px` : this.width;

    return html`
      <div class="layout-sider" style=${`width: ${activeWidth};`}>
        <div class="layout-sider-content"><slot></slot></div>
        ${this.collapsible
          ? html`
              <div class="layout-sider-trigger" @click=${this.toggleCollapse}>
                <slot name="trigger">
                  <span class="layout-sider-arrow">${triggerIcon}</span>
                </slot>
              </div>
            `
          : null}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-layout-sider': SmWcLayoutSider;
  }
}