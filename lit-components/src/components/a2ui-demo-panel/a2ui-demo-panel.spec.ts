import { describe, expect, it } from 'vitest';
import './a2ui-demo-panel';

describe('sm-wc-a2ui-demo-panel', () => {
  it('renders the A2UI surface and updates on button click', async () => {
    const el = document.createElement('sm-wc-a2ui-demo-panel') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.a2ui-status')?.textContent).toContain('A2UI surface 已创建');
    expect(el.shadowRoot?.querySelector('a2ui-surface')).toBeTruthy();

    const updateButton = el.shadowRoot?.querySelector<HTMLElement>('#btn-a2ui-update');
    updateButton?.click();
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.a2ui-status')?.textContent).toContain('A2UI surface 已更新 1 次');
    el.remove();
  });
});
