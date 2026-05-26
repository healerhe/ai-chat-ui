import '../../components/button/button';
import '../../components/card/card';

import { A2uiSurface, Context, basicCatalog } from '@a2ui/lit/v0_9';
import { MessageProcessor } from '@a2ui/web_core/v0_9';
import { ContextProvider } from '@lit/context';
import { renderMarkdown } from '@a2ui/markdown-it';
import { css, html, LitElement } from 'lit';
import { customElement, state } from 'lit/decorators.js';

type A2uiSurfaceModel = NonNullable<InstanceType<typeof A2uiSurface>['surface']>;

@customElement('sm-wc-a2ui-demo-panel')
export class SmWcA2uiDemoPanel extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
    }

    .a2ui-panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 180px;
    }

    .a2ui-status,
    .muted-text {
      color: var(--sm-color-text-secondary);
      font-size: 12px;
    }

    .loading {
      min-height: 120px;
      display: grid;
      place-items: center;
      border-radius: 12px;
      border: 1px dashed var(--sm-color-border);
      color: var(--sm-color-text-secondary);
      background: var(--sm-color-bg-container);
    }

    .a2ui-surface {
      display: block;
      min-height: 120px;
      padding: 12px;
      border-radius: 12px;
      border: 1px solid var(--sm-color-border);
      background: var(--sm-color-bg-container);
    }

    .button-row {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      align-items: center;
    }
  `;

  @state()
  private a2uiSurface?: A2uiSurfaceModel;

  @state()
  private a2uiStatus = '初始化 A2UI surface...';

  @state()
  private a2uiUpdateCount = 0;

  private readonly markdownProvider = new ContextProvider(this, {
    context: Context.markdown,
    initialValue: renderMarkdown,
  });

  private readonly processor = new MessageProcessor([basicCatalog]);

  connectedCallback(): void {
    super.connectedCallback();
    this.markdownProvider.setValue(renderMarkdown);

    this.processor.onSurfaceCreated((surface) => {
      if (surface.id === 'demo-surface') {
        this.a2uiSurface = surface;
        this.a2uiStatus = 'A2UI surface 已创建';
      }
    });

    this.processor.processMessages([
      {
        version: 'v0.9',
        createSurface: {
          surfaceId: 'demo-surface',
          catalogId: basicCatalog.id,
        },
      },
      {
        version: 'v0.9',
        updateComponents: {
          surfaceId: 'demo-surface',
          components: [
            {
              id: 'root',
              component: 'Text',
              variant: 'h2',
              text: 'A2UI Surface 已接入 Lit Components',
            },
          ],
        },
      },
    ]);
  }

  private readonly handleA2uiUpdate = (): void => {
    this.a2uiUpdateCount += 1;
    this.a2uiStatus = `A2UI surface 已更新 ${this.a2uiUpdateCount} 次`;

    this.processor.processMessages([
      {
        version: 'v0.9',
        updateComponents: {
          surfaceId: 'demo-surface',
          components: [
            {
              id: 'root',
              component: 'Text',
              variant: 'h2',
              text: `A2UI Surface 已更新 ${this.a2uiUpdateCount} 次`,
            },
          ],
        },
      },
    ]);
  };

  render() {
    return html`
      <sm-wc-card heading="A2UI 集成示例" subheading="MessageProcessor + basicCatalog" width="100%">
        <div class="a2ui-panel">
          <div class="a2ui-status">${this.a2uiStatus}</div>
          ${this.a2uiSurface
            ? html`<a2ui-surface class="a2ui-surface" .surface=${this.a2uiSurface}></a2ui-surface>`
            : html`<div class="loading">Loading A2UI surface...</div>`}
          <div class="button-row">
            <sm-wc-button id="btn-a2ui-update" type="primary" size="small" @click=${this.handleA2uiUpdate}>
              更新 A2UI 文案
            </sm-wc-button>
          </div>
        </div>
        <div slot="footer" class="muted-text">使用 @a2ui/lit/v0_9 + @a2ui/web_core/v0_9 接入。</div>
      </sm-wc-card>
    `;
  }
}
