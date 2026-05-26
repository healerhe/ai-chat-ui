# sm-wc-ai-chat-actions

聊天消息的快捷操作按钮组，用于承载助手消息下方的二级动作入口。

## 标签

- `sm-wc-ai-chat-actions`

## 属性

- `messageId: string`
  - 当前消息 ID。
- `actions: MessageAction[]`
  - 可渲染的快捷操作列表。

## 事件

- `message-action`
  - 点击按钮时触发。
  - `event.detail.messageId: string`
  - `event.detail.action: MessageAction`

## 示例

```html
<sm-wc-ai-chat-actions id="actions"></sm-wc-ai-chat-actions>
<script type="module">
  const el = document.getElementById('actions');
  el.messageId = 'msg-1';
  el.actions = [
    { label: '查看结果', type: 'view-result' },
    { label: '查看地图', type: 'view-map' },
  ];
</script>
```