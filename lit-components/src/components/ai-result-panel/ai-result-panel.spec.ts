import { describe, expect, it, vi } from 'vitest';
import './ai-result-panel';
import type { AiResultPanel } from './ai-result-panel';

describe('sm-wc-ai-result-panel', () => {
  it('renders result title and image', async () => {
    const el = document.createElement('sm-wc-ai-result-panel') as AiResultPanel;
    el.resultData = {
      resultId: 'r-1',
      title: '测试地图',
      summary: '测试摘要',
      contents: [{ id: 'c-1', type: 'image', title: '预览图', data: 'https://example.com/map.png' }],
    };

    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.panel-title')?.textContent).toContain('测试地图');
    expect(el.shadowRoot?.querySelector('.media-image')).toBeTruthy();
  });

  it('emits print-result', async () => {
    const el = document.createElement('sm-wc-ai-result-panel') as AiResultPanel;
    el.resultData = {
      resultId: 'r-2',
      title: '测试地图',
      summary: '测试摘要',
      contents: [],
    };

    const onPrint = vi.fn();
    el.addEventListener('print-result', (event) => {
      const customEvent = event as CustomEvent<string>;
      onPrint(customEvent.detail);
    });

    document.body.appendChild(el);
    await el.updateComplete;

    const button = el.shadowRoot?.querySelector('.btn') as HTMLButtonElement;
    button.click();

    expect(onPrint).toHaveBeenCalledWith('r-2');
  });
});
