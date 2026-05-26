import {
  Component,
  Event,
  EventEmitter,
  h,
  Host,
  Prop,
  State,
  Watch,
} from "@stencil/core";

/**
 * 侧边栏组件，支持折叠/展开
 * @slot default - 插入内容
 * @slot trigger - 自定义折叠按钮
 * @see https://www.antdv.com/components/layout-cn
 */
@Component({
  tag: "sm-wc-layout-sider",
  styleUrl: "./layout-sider.css",
  shadow: true,
})
export class LayoutSider {
  /** 侧边栏宽度 */
  @Prop() width: string = "200px";
  /** 收缩后宽度 */
  @Prop() collapsedWidth: number = 80;
  /** 是否可收起 */
  @Prop() collapsible: boolean = false;
  /** 当前收起状态 */
  @Prop({ mutable: true }) collapsed: boolean = false;

  /** 反转折叠箭头方向 */
  @Prop() reverseArrow: boolean = false;

  @State() private isHidden = false;

  /** 展开-收起时的回调 */
  @Event({ eventName: "collapse" }) collapseEvent!: EventEmitter<boolean>;
  /** 触发响应式布局时的回调 */
  @Event({ eventName: "breakpoint" }) breakpointEvent!: EventEmitter<boolean>;

  @Watch("collapsed")
  handleCollapsedChange(newValue: boolean) {
    this.collapseEvent.emit(newValue);
  }

  private toggleCollapse() {
    if (this.collapsible) {
      this.collapsed = !this.collapsed;
    }
  }

  private handleResize = () => {
    const width = window.innerWidth;
    if (width < 768 && !this.isHidden) {
      this.isHidden = true;
      this.collapsed = true;
      this.breakpointEvent.emit(true);
    } else if (width >= 768 && this.isHidden) {
      this.isHidden = false;
      this.collapsed = false;
      this.breakpointEvent.emit(false);
    }
  };

  componentDidLoad() {
    window.addEventListener("resize", this.handleResize);
    this.handleResize();
  }

  disconnectedCallback() {
    window.removeEventListener("resize", this.handleResize);
  }

  render() {
    const triggerIcon = this.collapsed
      ? this.reverseArrow
        ? "<"
        : ">"
      : this.reverseArrow
        ? ">"
        : "<";
    
    const width = this.collapsed ? `${this.collapsedWidth}px` : this.width;
    
    return (
      <Host
        class={{
          "layout-sider": true,
          "layout-sider-collapsed": this.collapsed,
        }}
        style={{ width }}
      >
        <div class="layout-sider-content">
          <slot></slot>
        </div>
        {this.collapsible && (
          <div
            class="layout-sider-trigger"
            onClick={() => this.toggleCollapse()}
          >
            <slot name="trigger">
              <span class="layout-sider-arrow">{triggerIcon}</span>
            </slot>
          </div>
        )}
      </Host>
    );
  }
}
