# sm-wc-ai-chat-messages

聊天消息展示组件，负责渲染用户消息、助手消息和流式输入态。

## 标签

- `sm-wc-ai-chat-messages`

## 属性

- `messages: ChatMessage[]`
  - 消息列表，角色支持 `user` 和 `assistant`。
- `isLoading: boolean`
  - 是否展示“正在输入”状态。

## 事件

- `jump-to-bottom-change`
  - 消息区滚动位置变化时触发。
  - `event.detail.showJumpToBottom: boolean`

## 方法

- `scrollToBottom()`
  - 主动滚动到底部。

## 示例

```html
<sm-wc-ai-chat-messages id="messages"></sm-wc-ai-chat-messages>
<script type="module">
  const el = document.getElementById('messages');
  el.messages = [
    { id: '1', role: 'assistant', content: '你好' },
    { id: '2', role: 'user', content: '帮我创建地图' },
  ];
  el.isLoading = true;
</script>
```
