# sm-wc-ai-chat-toolbars

助手消息底部操作工具条，用于提供复制内容和重新生成两个基础操作。

## 标签

- `sm-wc-ai-chat-toolbars`

## 属性

- `messageId: string`
  - 当前助手消息 ID。
- `content: string`
  - 当前助手消息文本内容，用于复制。

## 事件

- `regenerate`
  - 点击重新生成时触发。
  - `event.detail.messageId: string`

## 示例

```html
<sm-wc-ai-chat-toolbars
  message-id="assistant-1"
  content="当前助手回复内容"
></sm-wc-ai-chat-toolbars>
```