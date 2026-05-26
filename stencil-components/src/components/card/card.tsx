import { Component, Prop, h } from '@stencil/core';

@Component({
  tag: 'sm-wc-card',
  styleUrl: './card.css',
  shadow: true
})
export class Card {
  /** 卡片标题 */
  @Prop() heading: string = '';

  /** 卡片副标题 */
  @Prop() subheading: string = '';

  /** 卡片宽度 */
  @Prop() width: string = '300px';

  /** 卡片是否带阴影 */
  @Prop() shadow: boolean = true;

  /** 卡片是否可悬浮 */
  @Prop() hoverable: boolean = false;

  render() {
    const classNames = [
      'card',
      this.shadow ? 'card-shadow' : '',
      this.hoverable ? 'card-hoverable' : ''
    ].filter(Boolean).join(' ');

    return (
      <div class={classNames} style={{ width: this.width }}>
        {this.heading && (
          <div class="card-header">
            <h3 class="card-title">{this.heading}</h3>
            {this.subheading && <p class="card-subtitle">{this.subheading}</p>}
          </div>
        )}
        <div class="card-body">
          <slot />
        </div>
        <div class="card-footer">
          <slot name="footer" />
        </div>
      </div>
    );
  }
}
