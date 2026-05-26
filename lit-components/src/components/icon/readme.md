# sm-wc-icon

通用图标组件，用于统一承载聊天相关组件里的 SVG 图标。

## 标签

- `sm-wc-icon`

## 属性

- `name: IconName`
  - 当前图标名称。
- `size: number`
  - 图标尺寸，单位为像素，默认 `16`。
- `label: string`
  - 可选的无障碍文本；未传时按装饰性图标渲染。

图标颜色固定跟随 `currentColor`。如需改色，请在外层元素上设置 `color`。

## 已支持图标

- `plus`
- `ellipsis-horizontal`
- `copy`
- `check`
- `regenerate`
- `chevron-down`
- `arrow-up`
- `stop`

## 示例

```html
<sm-wc-icon name="plus" size="12"></sm-wc-icon>
<sm-wc-icon name="copy" size="16" label="复制"></sm-wc-icon>
```