import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-footer e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-layout-footer>Footer</sm-wc-layout-footer>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders with layout-footer class', async () => {
    const { root } = await render(<sm-wc-layout-footer>Footer</sm-wc-layout-footer>);
    const shadowRoot = root.shadowRoot;
    const footer = shadowRoot.querySelector('.layout-footer');
    expect(footer).toBeTruthy();
  });
});
