import { LitElement, css, html } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "../icon/icon";
import "../button/button";
import type {
  ChatConversation,
  ChatConversationGroup,
  DeleteConversationDetail,
  RenameConversationDetail,
  SwitchConversationDetail,
} from "./types";

@customElement("sm-wc-ai-chat-conversations")
export class AiChatSessionSidebar extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      height: 100%;
      box-sizing: border-box;
      color: var(--sm-ai-sidebar-text);
    }

    .chat-conversations {
      height: 100%;
      padding: 12px;
      box-sizing: border-box;
      overflow-y: auto;
      background: var(--sm-ai-sidebar-bg);
    }

    .conversation-create-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .conversation-create-btn::part(button) {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: 1px solid var(--sm-ai-sidebar-btn-border);
      background: var(--sm-ai-sidebar-btn-bg);
      border-radius: 14px;
      padding: 10px 12px;
      cursor: pointer;
      color: inherit;
    }

    .conversation-create-icon {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--sm-ai-sidebar-icon-border);
      color: var(--sm-ai-sidebar-btn-text);
      box-sizing: border-box;
      flex: 0 0 auto;
    }

    .conversation-create-icon sm-wc-icon {
      display: block;
    }

    .conversation-create-text {
      color: var(--sm-ai-sidebar-btn-text);
      font-size: 14px;
      font-weight: 500;
    }

    .conversation-create-shortcut {
      margin-left: auto;
      color: var(--sm-ai-sidebar-shortcut-text);
      font-size: 12px;
    }

    .conversation-group-title {
      margin: 16px 4px 8px;
      color: var(--sm-ai-sidebar-group-title);
      font-size: 12px;
      line-height: 1;
      font-weight: 600;
    }

    .conversation-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .conversation-list li + li {
      margin-top: 4px;
    }

    .conversation-item {
      width: 100%;
      height: 40px;
      box-sizing: border-box;
      border: 1px solid transparent;
      border-radius: 10px;
      background: transparent;
      color: inherit;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 9px 6px 9px 10px;
      font-size: 14px;
      line-height: 22px;
    }

    .conversation-item:not(.conversation-item--active):hover {
      background: var(--sm-ai-sidebar-item-hover-bg);
      border-color: transparent;
    }

    .conversation-item--active,
    .conversation-item--active:hover {
      background: var(--sm-ai-sidebar-item-active-bg);
      border-color: var(--sm-ai-sidebar-item-active-border);
    }

    .conversation-item-main {
      flex: 1;
      min-width: 0;
    }

    .conversation-item-main::part(button) {
      width: 100%;
      border: 0;
      background: transparent;
      color: inherit;
      text-align: left;
      padding: 4px 6px;
      cursor: pointer;
      border-radius: 8px;
    }

    .conversation-item-title {
      display: block;
      flex: 1;
      color: var(--sm-ai-sidebar-item-text);
      font-size: 14px;
      line-height: 1.4;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .conversation-item-more-wrap {
      position: relative;
      flex: 0 0 auto;
      display: flex;
    }

    .conversation-item-more {
      width: 22px;
      height: 22px;
    }

    .conversation-item-more::part(button) {
      width: 22px;
      height: 22px;
      padding: 0;
      border: 1px solid transparent;
      border-radius: 8px;
      background: transparent;
      color: var(--sm-ai-sidebar-shortcut-text);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      opacity: 0;
      transition:
        opacity 0.12s ease,
        background-color 0.12s ease,
        border-color 0.12s ease,
        border-radius 0.12s ease;
    }

    .conversation-item-more sm-wc-icon {
      width: 14px;
      height: 14px;
    }

    .conversation-item--active .conversation-item-more::part(button),
    .conversation-item:hover .conversation-item-more::part(button),
    .conversation-item-more--open::part(button) {
      opacity: 1;
    }

    .conversation-item-more:hover::part(button) {
      border-radius: 50%;
      background: var(--sm-btn-button-hover-color);
      border-color: transparent;
    }

    .conversation-item-menu {
      position: absolute;
      top: 24px;
      right: 0;
      min-width: 112px;
      border: 1px solid var(--sm-ai-sidebar-btn-border);
      border-radius: 10px;
      background: var(--sm-ai-sidebar-btn-bg);
      box-shadow: var(--sm-ai-sidebar-menu-shadow);
      padding: 4px;
      z-index: 10;
    }

    .conversation-item-menu-btn::part(button) {
      width: 100%;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--sm-ai-sidebar-item-text);
      text-align: left;
      font-size: 13px;
      line-height: 1;
      padding: 8px;
      cursor: pointer;
    }

    .conversation-item-menu-btn:hover::part(button) {
      background: var(--sm-ai-sidebar-item-hover-bg);
    }

    .conversation-item-menu-btn--danger::part(button) {
      color: var(--sm-ai-sidebar-danger-text);
    }
  `;

  @property({ attribute: false })
  conversations: ChatConversation[] = [];

  @property({ type: String, attribute: "active-conversation-id" })
  activeConversationId = "";

  @property({ type: String, attribute: "create-button-text" })
  createButtonText = "开启新对话";

  @state()
  private menuConversationId = "";

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("click", this.onDocumentClick, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener("click", this.onDocumentClick, true);
    super.disconnectedCallback();
  }

  private formatGroupLabel(timestamp: number): string {
    const date = new Date(timestamp);
    const now = new Date();
    const isSameDay =
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate();

    if (isSameDay) {
      return "今天";
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    return `${year}-${month}`;
  }

  private get groupedConversations(): ChatConversationGroup[] {
    const sorted = this.conversations
      .slice()
      .sort((a, b) => b.updatedAt - a.updatedAt);

    const groups: ChatConversationGroup[] = [];

    for (const conversation of sorted) {
      const label = this.formatGroupLabel(conversation.updatedAt);
      const targetGroup = groups.find((group) => group.label === label);

      if (targetGroup) {
        targetGroup.conversations.push(conversation);
        continue;
      }

      groups.push({
        label,
        conversations: [conversation],
      });
    }

    return groups;
  }

  private readonly onCreate = (): void => {
    this.dispatchEvent(
      new CustomEvent("create", {
        bubbles: true,
        composed: true,
      }),
    );
  };

  private readonly onSwitch = (conversation: ChatConversation): void => {
    const detail: SwitchConversationDetail = {
      conversationId: conversation.id,
    };

    this.dispatchEvent(
      new CustomEvent<SwitchConversationDetail>("change", {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  };

  private readonly onToggleMenu = (event: Event, id: string): void => {
    event.stopPropagation();
    this.menuConversationId = this.menuConversationId === id ? "" : id;
  };

  private readonly onDocumentClick = (): void => {
    this.menuConversationId = "";
  };

  private readonly onRename = (
    event: Event,
    conversation: ChatConversation,
  ): void => {
    event.stopPropagation();
    const detail: RenameConversationDetail = {
      conversationId: conversation.id,
      title: conversation.title,
    };

    this.menuConversationId = "";
    this.dispatchEvent(
      new CustomEvent<RenameConversationDetail>("rename", {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  };

  private readonly onDelete = (
    event: Event,
    conversation: ChatConversation,
  ): void => {
    event.stopPropagation();
    const detail: DeleteConversationDetail = {
      conversationId: conversation.id,
    };

    this.menuConversationId = "";
    this.dispatchEvent(
      new CustomEvent<DeleteConversationDetail>("delete", {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  };

  render() {
    return html`
      <section class="chat-conversations" aria-label="会话列表">
        <sm-wc-button
          class="conversation-create-btn"
          type="default"
          @click=${this.onCreate}
        >
          <sm-wc-icon name="message-circle-plus"></sm-wc-icon>
          <span class="conversation-create-text">${this.createButtonText}</span>
        </sm-wc-button>

        ${this.groupedConversations.map(
          (group) => html`
            <h3 class="conversation-group-title">${group.label}</h3>
            <ul class="conversation-list">
              ${group.conversations.map(
                (conversation) => html`
                  <li>
                    <div
                      class="conversation-item ${conversation.id ===
                      this.activeConversationId
                        ? "conversation-item--active"
                        : ""}"
                    >
                      <div
                        class="conversation-item-main"
                        @click=${() => this.onSwitch(conversation)}
                      >
                        <span class="conversation-item-title"
                          >${conversation.title}</span
                        >
                      </div>
                      <span
                        class="conversation-item-more-wrap"
                        @click=${(event: Event) => event.stopPropagation()}
                      >
                        <sm-wc-button
                          class="conversation-item-more ${this
                            .menuConversationId === conversation.id
                            ? "conversation-item-more--open"
                            : ""}"
                          type="default"
                          aria-label="更多操作"
                          @click=${(event: Event) =>
                            this.onToggleMenu(event, conversation.id)}
                        >
                          <sm-wc-icon name="ellipsis-horizontal"></sm-wc-icon>
                        </sm-wc-button>

                        ${this.menuConversationId === conversation.id
                          ? html`
                              <div
                                class="conversation-item-menu"
                                role="menu"
                                aria-label="会话菜单"
                              >
                                <sm-wc-button
                                  class="conversation-item-menu-btn"
                                  type="default"
                                  @click=${(event: Event) =>
                                    this.onRename(event, conversation)}
                                >
                                  重命名
                                </sm-wc-button>
                                <sm-wc-button
                                  class="conversation-item-menu-btn conversation-item-menu-btn--danger"
                                  type="danger"
                                  @click=${(event: Event) =>
                                    this.onDelete(event, conversation)}
                                >
                                  删除
                                </sm-wc-button>
                              </div>
                            `
                          : ""}
                      </span>
                    </div>
                  </li>
                `,
              )}
            </ul>
          `,
        )}
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "sm-wc-ai-chat-conversations": AiChatSessionSidebar;
  }
}
