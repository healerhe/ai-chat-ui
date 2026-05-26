# sm-wc-ai-chat-sender

聊天输入区组件，负责输入框、发送按钮与回到底部按钮展示。

## 标签

- `sm-wc-ai-chat-sender`

## 属性

- `isLoading: boolean`
  - 是否处于发送中。
- `placeholder: string`
  - 输入框占位文案。
- `showJumpToBottom: boolean`
  - 是否显示回到底部按钮。

## 事件

- `send-message`
  - 点击发送或回车发送时触发。
  - `event.detail.message: string`
- `jump-to-bottom`
  - 点击回到底部按钮时触发。

## 示例

```html
<sm-wc-ai-chat-sender id="sender"></sm-wc-ai-chat-sender>
<script type="module">
  const el = document.getElementById('sender');
  el.placeholder = '请输入...';
  el.showJumpToBottom = true;

  el.addEventListener('send-message', (event) => {
    console.log(event.detail.message);
  });

  el.addEventListener('jump-to-bottom', () => {
    console.log('jump');
  });
</script>
```
