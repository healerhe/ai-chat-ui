# sm-wc-ai-chat-welcome

欢迎区展示组件，用于聊天空状态下的品牌欢迎文案。

## 标签

- `sm-wc-ai-chat-welcome`

## 属性

- `title: string`
  - 主标题品牌文案。
  - 默认值：``
- `description: string`
  - 副标题描述文案。
  - 默认值：``
提示词能力已拆分到 `sm-wc-ai-chat-prompts` 组件。

## Slot

- `logo`
  - 可选。自定义左侧 logo。
- 右侧 logo 为组件内置默认图形。

## 示例

```html
<sm-wc-ai-chat-welcome id="welcome"></sm-wc-ai-chat-welcome>
<script type="module">
  const el = document.getElementById('welcome');
  el.title = 'WebXPro';
  el.description = '一句话智能制图助手';
</script>
```
