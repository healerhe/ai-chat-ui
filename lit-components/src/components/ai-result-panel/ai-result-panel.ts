import { LitElement, css, html } from 'lit';
import type { TemplateResult } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ChatResultData } from './types';
import '../button/button';

@customElement('sm-wc-ai-result-panel')
export class AiResultPanel extends LitElement {
  static readonly styles = css`
    :host {
      display: block;
      height: 100%;
      color: var(--sm-ai-color-text);
    }

    .panel {
      height: 100%;
      display: flex;
      flex-direction: column;
      border: 1px solid var(--sm-ai-panel-border);
      border-radius: 18px;
      background: var(--sm-ai-panel-bg);
      overflow: hidden;
      box-shadow: var(--sm-ai-panel-shadow);
    }

    .panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 16px;
      border-bottom: 1px solid var(--sm-ai-panel-header-border);
      background: var(--sm-ai-panel-header-bg);
    }

    .panel-title {
      margin: 0;
      font-size: 17px;
      line-height: 1.2;
      font-weight: 700;
      color: var(--sm-ai-panel-title);
    }

    .panel-actions {
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .btn::part(button) {
      border: 1px solid var(--sm-ai-panel-btn-border);
      background: var(--sm-ai-panel-bg);
      color: var(--sm-ai-panel-btn-text);
      border-radius: 10px;
      padding: 6px 10px;
      font-size: 12px;
      line-height: 1;
      cursor: pointer;
    }

    .btn:hover::part(button) {
      background: var(--sm-ai-panel-btn-hover-bg);
    }

    .btn-close::part(button) {
      width: 28px;
      height: 28px;
      border-radius: 999px;
      padding: 0;
      font-size: 15px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .panel-body {
      flex: 1;
      min-height: 0;
      overflow: hidden;
      padding: 10px;
      background: var(--sm-ai-panel-body-bg);
    }

    .media-wrap {
      width: 100%;
      height: 100%;
      border-radius: 10px;
      border: 1px solid var(--sm-ai-panel-border);
      overflow: hidden;
      background: var(--sm-ai-panel-media-bg);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .media-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .media-placeholder {
      width: 100%;
      height: 100%;
      background: var(--sm-ai-panel-placeholder-bg);
    }

    .content-item {
      display: none;
    }
  `;

  @property({ type: Boolean })
  loading = false;

  @property({ type: String })
  error = '';

  @property({ attribute: false })
  resultData: ChatResultData | null = null;

  private readonly handleClose = (): void => {
    this.dispatchEvent(
      new CustomEvent('close-result', {
        bubbles: true,
        composed: true,
      }),
    );
  };

  private readonly handlePrint = (): void => {
    if (!this.resultData) {
      return;
    }

    this.dispatchEvent(
      new CustomEvent<string>('print-result', {
        detail: this.resultData.resultId,
        bubbles: true,
        composed: true,
      }),
    );
  };

  private renderBodyContent(): TemplateResult {
    const imageItem = this.resultData?.contents.find((item) => item.type === 'image');

    if (this.loading || this.error || !imageItem) {
      return html`<div class="media-wrap"><div class="media-placeholder" aria-hidden="true"></div></div>`;
    }

    return html`
      <div class="media-wrap">
        <img class="media-image" src=${imageItem.data} alt=${imageItem.title} />
      </div>
    `;
  }

  render() {
    const title = this.resultData?.title ?? '结果面板';

    return html`
      <section class="panel" aria-label="结果面板">
        <header class="panel-header">
          <h2 class="panel-title">${title}</h2>
          <div class="panel-actions">
            <sm-wc-button class="btn" type="default" @click=${this.handlePrint}>打印</sm-wc-button>
            <sm-wc-button class="btn btn-close" type="default" aria-label="关闭结果" @click=${this.handleClose}>×</sm-wc-button>
          </div>
        </header>

        <div class="panel-body">
          ${this.renderBodyContent()}
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-ai-result-panel': AiResultPanel;
  }
}
