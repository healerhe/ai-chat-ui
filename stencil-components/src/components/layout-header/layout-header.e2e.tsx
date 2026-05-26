import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-header e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-layout-header>Header</sm-wc-layout-header>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders with layout-header class', async () => {
    const { root } = await render(<sm-wc-layout-header>Header</sm-wc-layout-header>);
    const shadowRoot = root.shadowRoot;
    const header = shadowRoot.querySelector('.layout-header');
    expect(header).toBeTruthy();
  });
});
