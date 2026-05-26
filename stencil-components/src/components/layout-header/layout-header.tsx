import { Component, h, Host, Prop } from "@stencil/core";

/**
 * 顶部布局组件
 * @slot default - 插入内容
 * @see https://www.antdv.com/components/layout-cn
 */
@Component({
  tag: "sm-wc-layout-header",
  styleUrl: "./layout-header.css",
  shadow: true,
})
export class LayoutHeader {
  /** 头部高度 */
  @Prop() height: string = "54px";

  render() {
    return (
      <Host
        class={{ "layout-header": true }}
        style={{ height: this.height, lineHeight: this.height, width: '100%' }}
      >
        <slot></slot>
      </Host>
    );
  }
}
