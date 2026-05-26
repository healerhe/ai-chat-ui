import { Component, h, Host, Prop, State } from "@stencil/core";

/**
 * 默认布局组件，三列布局（左侧 sider + 中间 content + 右侧 sider）
 * @slot left - 左侧 sider 内容
 * @slot right - 右侧 sider 内容
 * @slot default - 中间 content 内容
 * @slot footer - footer 内容
 * @slot header - header 右侧内容
 * @see https://www.antdv.com/components/layout-cn
 */
@Component({
  tag: "sm-wc-default-layout",
  styleUrl: "./default-layout.css",
  shadow: true,
})
export class LayoutDefault {
  /** Logo 图片地址 */
  @Prop() logo?: string;
  /** 标题文字 */
  @Prop({ attribute: 'title' }) headerTitle: string = "Default Title";
  /** 左侧 sider 默认宽度 */
  @Prop() leftSiderWidth: string = "200px";
  /** 右侧 sider 默认宽度 */
  @Prop() rightSiderWidth: string = "200px";
  /** 左侧 sider 最小宽度 */
  @Prop() leftSiderMinWidth: string = "80px";
  /** 左侧 sider 最大宽度 */
  @Prop() leftSiderMaxWidth: string = "400px";
  /** 右侧 sider 最小宽度 */
  @Prop() rightSiderMinWidth: string = "80px";
  /** 右侧 sider 最大宽度 */
  @Prop() rightSiderMaxWidth: string = "400px";

  @State() currentLeftWidth: string = this.leftSiderWidth;
  @State() currentRightWidth: string = this.rightSiderWidth;

  private isDraggingLeft = false;
  private isDraggingRight = false;
  private dragStartX = 0;
  private dragStartLeftWidth = 0;
  private dragStartRightWidth = 0;

  private dragHandleLeftRef?: HTMLDivElement;
  private dragHandleRightRef?: HTMLDivElement;

  componentDidLoad() {
    this.dragHandleLeftRef?.addEventListener("mousedown", this.onDragLeftStart);
    this.dragHandleRightRef?.addEventListener("mousedown", this.onDragRightStart);
    document.addEventListener("mousemove", this.handleDragMove);
    document.addEventListener("mouseup", this.handleDragEnd);
  }

  disconnectedCallback() {
    this.dragHandleLeftRef?.removeEventListener("mousedown", this.onDragLeftStart);
    this.dragHandleRightRef?.removeEventListener("mousedown", this.onDragRightStart);
    document.removeEventListener("mousemove", this.handleDragMove);
    document.removeEventListener("mouseup", this.handleDragEnd);
  }

  private onDragLeftStart = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    this.isDraggingLeft = true;
    this.dragStartX = e.clientX;
    this.dragStartLeftWidth = parseInt(this.currentLeftWidth);
  };

  private onDragRightStart = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    this.isDraggingRight = true;
    this.dragStartX = e.clientX;
    this.dragStartRightWidth = parseInt(this.currentRightWidth);
  };

  private handleDragMove = (e: MouseEvent) => {
    if (this.isDraggingLeft) {
      const delta = e.clientX - this.dragStartX;
      let newWidth = this.dragStartLeftWidth + delta;
      const minWidth = parseInt(this.leftSiderMinWidth);
      const maxWidth = parseInt(this.leftSiderMaxWidth);
      newWidth = Math.max(minWidth, Math.min(maxWidth, newWidth));
      this.currentLeftWidth = `${newWidth}px`;
    } else if (this.isDraggingRight) {
      const delta = this.dragStartX - e.clientX;
      let newWidth = this.dragStartRightWidth + delta;
      const minWidth = parseInt(this.rightSiderMinWidth);
      const maxWidth = parseInt(this.rightSiderMaxWidth);
      newWidth = Math.max(minWidth, Math.min(maxWidth, newWidth));
      this.currentRightWidth = `${newWidth}px`;
    }
  };

  private handleDragEnd = () => {
    this.isDraggingLeft = false;
    this.isDraggingRight = false;
  };

  render() {
    return (
      <Host>
        <sm-wc-layout class="default-layout">
          <sm-wc-layout-header class="default-layout-header">
            <div class="default-layout-header-left">
              {this.logo && (
                <img
                  src={this.logo}
                  alt="logo"
                  class="default-layout-logo-img"
                />
              )}
              <span class="default-layout-title">{this.headerTitle}</span>
            </div>
            <div class="default-layout-header-center"></div>
            <div class="default-layout-header-right">
              <slot name="header"></slot>
            </div>
          </sm-wc-layout-header>

          <sm-wc-layout has-sider class="default-layout-body">
            <div
              class="default-layout-sider-left-wrapper"
              style={{ width: this.currentLeftWidth }}
            >
              <sm-wc-layout-sider class="default-layout-sider-left">
                <slot name="left"></slot>
              </sm-wc-layout-sider>
              <div
                class="sider-drag-handle sider-drag-handle-left"
                ref={(el) => (this.dragHandleLeftRef = el as HTMLDivElement)}
              ></div>
            </div>

            <sm-wc-layout class="default-layout-main">
              <sm-wc-layout-content class="default-layout-content">
                <slot></slot>
              </sm-wc-layout-content>
              <sm-wc-layout-footer class="default-layout-footer">
                <slot name="footer"></slot>
              </sm-wc-layout-footer>
            </sm-wc-layout>

            <div
              class="default-layout-sider-right-wrapper"
              style={{ width: this.currentRightWidth }}
            >
              <div
                class="sider-drag-handle sider-drag-handle-right"
                ref={(el) => (this.dragHandleRightRef = el as HTMLDivElement)}
              ></div>
              <sm-wc-layout-sider class="default-layout-sider-right">
                <slot name="right"></slot>
              </sm-wc-layout-sider>
            </div>
          </sm-wc-layout>
        </sm-wc-layout>
      </Host>
    );
  }
}
