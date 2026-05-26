# sm-wc-ai-chat

DeepSeek / ChatGPT 风格的 AI 对话 Web Component。

该组件已拆分为三个层次：

- `sm-wc-ai-chat`：根容器，负责会话态切换和 slot 投影。
- `sm-wc-ai-chat-messages`：消息展示区。
- `sm-wc-ai-chat-sender`：输入与发送区。

## 标签

- `sm-wc-ai-chat`

## 属性（Props）

- `messages: ChatMessage[]`
  - 对话消息列表。
  - `ChatMessage` 结构：
    - `id: string`
    - `role: 'user' | 'assistant'`
    - `content: string`
    - `timestamp?: string`
- `isLoading: boolean`
  - 是否处于流式回复中。
- `conversationId: string`（attribute: `conversation-id`）
  - 当前会话 ID。
  - 当为空字符串时，显示 `welcome` slot + composer。
  - 当有值时，显示 `messages` + composer。
- `placeholder: string`
  - 输入框占位文本。

## 事件（Events）

- `send-message`
  - 用户点击发送或按回车后触发。
  - `event.detail`：
    - `message: string`

## 使用示例

```html
<sm-wc-ai-chat id="chat" conversation-id="conversation-001">
  <div slot="welcome">欢迎提示内容</div>
</sm-wc-ai-chat>
<script type="module">
  const chat = document.getElementById('chat');
  chat.messages = [
    {
      id: 'assistant-1',
      role: 'assistant',
      content: '你好，我是 AI 助手。',
      timestamp: '10:30',
    },
  ];

  chat.addEventListener('send-message', (event) => {
    const detail = event.detail;
    console.log('用户输入：', detail.message);
  });
</script>
```

## 设计说明

- 组件使用 Shadow DOM，样式隔离。
- `assistant` 消息支持基础 Markdown（标题、列表、代码块、链接、加粗）。
- 建议在宿主应用中通过状态管理（如 Pinia）维护 `messages` 与流式事件消费。
