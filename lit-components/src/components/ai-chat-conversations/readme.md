# sm-wc-ai-chat-conversations

聊天会话左侧导航栏组件，用于展示会话分组、会话切换和新建会话入口。

## 标签

- `sm-wc-ai-chat-conversations`

## 属性

- `conversations: ChatConversation[]`
  - 会话列表。
- `activeConversationId: string`
  - 当前激活会话 ID。
- `createButtonText: string`
  - 新建会话按钮文案，默认 `开启新对话`。

## 事件

- `create-session`
  - 点击新建会话按钮时触发。
- `switch-conversation`
  - 点击会话项时触发。
  - `event.detail.conversationId: string`
- `rename-conversation`
  - 点击会话菜单中的“重命名”时触发。
  - `event.detail.conversationId: string`
  - `event.detail.title: string`
- `delete-conversation`
  - 点击会话菜单中的“删除”时触发。
  - `event.detail.conversationId: string`

## 示例

```html
<sm-wc-ai-chat-conversations id="chat-sidebar"></sm-wc-ai-chat-conversations>
<script type="module">
  const sidebar = document.getElementById('chat-sidebar');
  sidebar.conversations = [
    { conversationId: 'c1', title: '创建中国河流分布地图', updatedAt: Date.now() },
    { conversationId: 'c2', title: '创建上海市行政区 GDP 分级设色地图', updatedAt: Date.now() - 86400000 }
  ];
  sidebar.activeConversationId = 'c1';
</script>
```
