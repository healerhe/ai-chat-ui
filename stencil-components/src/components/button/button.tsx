import { Component, Prop, h } from '@stencil/core';

@Component({
  tag: 'sm-wc-button',
  styleUrl: './button.css',
  shadow: true
})
export class Button {
  /** 按钮类型 */
  @Prop() type: 'primary' | 'secondary' | 'danger' | 'default' = 'default';

  /** 按钮尺寸 */
  @Prop() size: 'small' | 'medium' | 'large' = 'medium';

  /** 是否禁用 */
  @Prop() disabled: boolean = false;

  /** 是否加载中 */
  @Prop() loading: boolean = false;

  render() {
    const classNames = [
      'btn',
      `btn-${this.type}`,
      `btn-${this.size}`,
      this.disabled ? 'btn-disabled' : '',
      this.loading ? 'btn-loading' : ''
    ].filter(Boolean).join(' ');

    return (
      <button class={classNames} disabled={this.disabled || this.loading}>
        {this.loading && <span class="spinner"></span>}
        <span class="btn-content">
          <slot />
        </span>
      </button>
    );
  }
}
