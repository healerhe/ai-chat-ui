import { Component, h, Host, Prop } from "@stencil/core";

/**
 * 底部布局组件
 * @slot default - 插入内容
 * @see https://www.antdv.com/components/layout-cn
 */
@Component({
  tag: "sm-wc-layout-footer",
  styleUrl: "./layout-footer.css",
  shadow: true,
})
export class LayoutFooter {
  /** 底部高度 */
  @Prop() height: string = "54px";

  render() {
    return (
      <Host
        class="layout-footer"
        style={{ height: this.height, lineHeight: this.height }}
      >
        <slot></slot>
      </Host>
    );
  }
}
