import { css, html, LitElement } from "lit";
import { customElement, property, state } from "lit/decorators.js";

@customElement("sm-wc-default-layout")
export class SmWcDefaultLayout extends LitElement {
  @property({ type: String })
  logo?: string;

  @property({ type: String, attribute: "title" })
  headerTitle = "Default Title";

  @property({ type: String, attribute: "left-sider-width" })
  leftSiderWidth = "200px";

  @property({ type: String, attribute: "right-sider-width" })
  rightSiderWidth = "200px";

  @property({ type: String, attribute: "left-sider-min-width" })
  leftSiderMinWidth = "80px";

  @property({ type: String, attribute: "left-sider-max-width" })
  leftSiderMaxWidth = "400px";

  @property({ type: String, attribute: "right-sider-min-width" })
  rightSiderMinWidth = "80px";

  @property({ type: String, attribute: "right-sider-max-width" })
  rightSiderMaxWidth = "400px";

  @state()
  private currentLeftWidth = this.leftSiderWidth;

  @state()
  private currentRightWidth = this.rightSiderWidth;

  private isDraggingLeft = false;
  private isDraggingRight = false;
  private dragStartX = 0;
  private dragStartLeftWidth = 0;
  private dragStartRightWidth = 0;

  static readonly styles = css`
    :host {
      display: block;
      height: 100%;
      box-sizing: border-box;
    }

    .default-layout {
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .default-layout-header {
      border-bottom: 1px solid var(--sm-color-border);
    }

    .default-layout-header-inner {
      width: 100%;
      display: flex;
      align-items: center;
    }

    .default-layout-header-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .default-layout-logo-img {
      height: 32px;
    }

    .default-layout-title {
      font-size: 18px;
      font-weight: 600;
    }

    .default-layout-header-center {
      flex: 1;
    }

    .default-layout-header-right {
      display: flex;
      align-items: center;
    }

    .default-layout-body {
      display: flex;
      height: calc(100% - 54px);
    }

    .default-layout-sider-left-wrapper,
    .default-layout-sider-right-wrapper {
      display: flex;
      flex-shrink: 0;
      position: relative;
    }

    .default-layout-sider-left,
    .default-layout-sider-right {
      flex: 1;
      background: var(--sm-color-bg-container);
    }

    .sider-drag-handle {
      position: absolute;
      top: 0;
      bottom: 0;
      width: 2px;
      cursor: col-resize;
      z-index: 10;
      transition: background-color 0.2s;
    }

    .sider-drag-handle:hover,
    .sider-drag-handle:active {
      background-color: var(--sm-color-primary, #1890ff);
    }

    .sider-drag-handle-left {
      right: 0;
      border-right: 1px solid var(--sm-color-border);
    }

    .sider-drag-handle-right {
      left: 0;
      border-left: 1px solid var(--sm-color-border);
    }

    .default-layout-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: auto;
      overflow: hidden;
    }

    .default-layout-content {
      flex: 1;
      overflow: auto;
      min-height: 0;
    }

    .default-layout-footer {
      flex-shrink: 0;
      background: var(--sm-color-bg);
      display: flex;
      align-items: center;
      justify-content: center;
      border-top: 1px solid var(--sm-color-border);
    }
  `;

  connectedCallback(): void {
    super.connectedCallback();
    this.currentLeftWidth = this.leftSiderWidth;
    this.currentRightWidth = this.rightSiderWidth;
    document.addEventListener("mousemove", this.handleDragMove);
    document.addEventListener("mouseup", this.handleDragEnd);
  }

  disconnectedCallback(): void {
    document.removeEventListener("mousemove", this.handleDragMove);
    document.removeEventListener("mouseup", this.handleDragEnd);
    super.disconnectedCallback();
  }

  private readonly onDragLeftStart = (event: MouseEvent) => {
    event.preventDefault();
    this.isDraggingLeft = true;
    this.dragStartX = event.clientX;
    this.dragStartLeftWidth = Number.parseInt(this.currentLeftWidth, 10);
  };

  private readonly onDragRightStart = (event: MouseEvent) => {
    event.preventDefault();
    this.isDraggingRight = true;
    this.dragStartX = event.clientX;
    this.dragStartRightWidth = Number.parseInt(this.currentRightWidth, 10);
  };

  private readonly handleDragMove = (event: MouseEvent) => {
    if (this.isDraggingLeft) {
      const delta = event.clientX - this.dragStartX;
      const minWidth = Number.parseInt(this.leftSiderMinWidth, 10);
      const maxWidth = Number.parseInt(this.leftSiderMaxWidth, 10);
      const nextWidth = Math.max(
        minWidth,
        Math.min(maxWidth, this.dragStartLeftWidth + delta),
      );
      this.currentLeftWidth = `${nextWidth}px`;
      return;
    }

    if (this.isDraggingRight) {
      const delta = this.dragStartX - event.clientX;
      const minWidth = Number.parseInt(this.rightSiderMinWidth, 10);
      const maxWidth = Number.parseInt(this.rightSiderMaxWidth, 10);
      const nextWidth = Math.max(
        minWidth,
        Math.min(maxWidth, this.dragStartRightWidth + delta),
      );
      this.currentRightWidth = `${nextWidth}px`;
    }
  };

  private readonly handleDragEnd = () => {
    this.isDraggingLeft = false;
    this.isDraggingRight = false;
  };

  private renderLogo() {
    const hasLogoSlot = this.querySelector('[slot="logo"]') !== null;
    if (hasLogoSlot) {
      return html`<slot name="logo"></slot>`;
    }

    return html`<img
      src=${this.logo ?? ""}
      alt="logo"
      class="default-layout-logo-img"
    />`;
  }

  private renderFooter() {
    const hasFooterSlot = this.querySelector('[slot="footer"]') !== null;
    if (hasFooterSlot) {
      return html`<sm-wc-layout-footer class="default-layout-footer">
        <slot name="footer"></slot>
      </sm-wc-layout-footer>`;
    }

    return null;
  }

  render() {
    return html`
      <sm-wc-layout class="default-layout">
        <sm-wc-layout-header class="default-layout-header">
          <div class="default-layout-header-inner">
            <div class="default-layout-header-left">
              ${this.renderLogo()}
              <span class="default-layout-title">${this.headerTitle}</span>
            </div>
            <div class="default-layout-header-center"></div>
            <div class="default-layout-header-right">
              <slot name="header"></slot>
            </div>
          </div>
        </sm-wc-layout-header>

        <sm-wc-layout has-sider class="default-layout-body">
          <div
            class="default-layout-sider-left-wrapper"
            style=${`width: ${this.currentLeftWidth};`}
          >
            <sm-wc-layout-sider
              class="default-layout-sider-left"
              width=${this.currentLeftWidth}
            >
              <slot name="left"></slot>
            </sm-wc-layout-sider>
            <div
              class="sider-drag-handle sider-drag-handle-left"
              @mousedown=${this.onDragLeftStart}
            ></div>
          </div>

          <sm-wc-layout class="default-layout-main">
            <sm-wc-layout-content class="default-layout-content">
              <slot></slot>
            </sm-wc-layout-content>
            ${this.renderFooter()}
          </sm-wc-layout>

          <div
            class="default-layout-sider-right-wrapper"
            style=${`width: ${this.currentRightWidth};`}
          >
            <div
              class="sider-drag-handle sider-drag-handle-right"
              @mousedown=${this.onDragRightStart}
            ></div>
            <sm-wc-layout-sider
              class="default-layout-sider-right"
              width=${this.currentRightWidth}
            >
              <slot name="right"></slot>
            </sm-wc-layout-sider>
          </div>
        </sm-wc-layout>
      </sm-wc-layout>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "sm-wc-default-layout": SmWcDefaultLayout;
  }
}
