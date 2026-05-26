import { Component, h, Host } from '@stencil/core';

/**
 * 内容区组件
 * @slot default - 插入内容
 * @see https://www.antdv.com/components/layout-cn
 */
@Component({
  tag: 'sm-wc-layout-content',
  styleUrl: './layout-content.css',
  shadow: true,
})
export class LayoutContent {
  render() {
    return (
      <Host class="layout-content">
        <slot></slot>
      </Host>
    );
  }
}
