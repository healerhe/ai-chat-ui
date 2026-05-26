import { Component, h, Host, Prop } from '@stencil/core';

/**
 * 布局组件，配合 Layout, Header, Content, Footer, Sider 使用
 * @slot default - 插入内容
 * @see https://www.antdv.com/components/layout-cn
 */
@Component({
  tag: 'sm-wc-layout',
  styleUrl: './layout.css',
  shadow: true,
})
export class Layout {
  /** 表示内容区是否有侧边栏 */
  @Prop() hasSider: boolean = false;

  render() {
    return (
      <Host class={{ 'layout': true, 'layout-has-sider': this.hasSider }}>
        <slot></slot>
      </Host>
    );
  }
}
