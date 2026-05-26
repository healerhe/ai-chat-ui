import './theme.css';
import './index';
import './components/a2ui-demo-panel/a2ui-demo-panel';

import { LitElement, css, html } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('lit-components-demo')
class LitComponentsDemo extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--sm-color-bg-layout);
      color: var(--sm-color-text);
    }

    .page-shell {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 16px;
      max-width: 1280px;
      margin: 0 auto;
      box-sizing: border-box;
    }

    .hero-card {
      padding: 20px 24px;
      border-radius: 16px;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.16), rgba(17, 24, 39, 0.08));
      border: 1px solid rgba(59, 130, 246, 0.16);
    }

    .hero-card h1 {
      margin: 0 0 8px;
      font-size: 28px;
      line-height: 1.2;
    }

    .hero-card p {
      margin: 0;
      color: var(--sm-color-text-secondary);
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 16px;
      align-items: start;
    }

    .button-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      align-items: center;
    }

    .muted-text {
      color: var(--sm-color-text-secondary);
      font-size: 12px;
    }

    @media (max-width: 960px) {
      .grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  private readonly handlePrimaryButtonClick = (): void => {
    const buttonLog = this.renderRoot.querySelector('#btn-log');

    if (buttonLog) {
      buttonLog.textContent = `Primary clicked at ${new Date().toLocaleTimeString()}`;
    }
  };

  render() {
    return html`
      <div class="page-shell">
        <section class="hero-card">
          <h1>Lit Components Demo</h1>
          <p>已集成 A2UI（Agent-to-User Interface）与自定义 Lit 组件。</p>
        </section>

        <section class="grid">
          <sm-wc-card heading="Lit 组件示例" subheading="已定义组件直接运行" width="100%">
            <div class="button-row">
              <sm-wc-button id="btn-primary" type="primary" @click=${this.handlePrimaryButtonClick}>Primary</sm-wc-button>
              <sm-wc-button type="secondary">Secondary</sm-wc-button>
              <sm-wc-button type="danger">Danger</sm-wc-button>
              <sm-wc-button disabled>Disabled</sm-wc-button>
            </div>
            <div slot="footer" id="btn-log" class="muted-text">点击按钮查看交互日志</div>
          </sm-wc-card>

          <sm-wc-a2ui-demo-panel></sm-wc-a2ui-demo-panel>

          <sm-wc-card heading="会话侧栏组件" subheading="sm-wc-ai-chat-conversations-sidebar" width="100%">
            <div style="height:320px;border:1px solid var(--sm-color-border-secondary);border-radius:12px;overflow:hidden;">
              <sm-wc-ai-chat-conversations
                .conversations=${[
                  {
                    conversationId: 'conversation-today-1',
                    title: '创建中国河流分布地图',
                    updatedAt: Date.now(),
                  },
                  {
                    conversationId: 'conversation-today-2',
                    title: '创建江苏省人口热力地图',
                    updatedAt: Date.now() - 1000 * 60 * 30,
                  },
                  {
                    conversationId: 'conversation-old-1',
                    title: '创建上海市行政区 GDP 分级设色地图',
                    updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 40,
                  },
                ]}
                active-conversation-id="conversation-today-1"
              ></sm-wc-ai-chat-conversations>
            </div>
          </sm-wc-card>
        </section>

        <sm-wc-default-layout title="Demo Layout" left-sider-width="220px" right-sider-width="220px">
          <div slot="header" style="display:flex;gap:8px;">
            <sm-wc-button size="small">Action</sm-wc-button>
          </div>

          <div slot="left">
            <sm-wc-card heading="Left Panel" width="100%">
              左侧面板内容
            </sm-wc-card>
          </div>

          <div>
            <sm-wc-card heading="Content" width="100%">
              中间内容区域。可拖动左右分隔线调整宽度。
            </sm-wc-card>
          </div>

          <div slot="right">
            <sm-wc-card heading="Right Panel" width="100%">
              右侧面板内容
            </sm-wc-card>
          </div>

          <div slot="footer" style="color:var(--sm-color-text-secondary);font-size:12px;">Footer Area</div>
        </sm-wc-default-layout>
      </div>
    `;
  }
}

document.body.appendChild(document.createElement('lit-components-demo'));