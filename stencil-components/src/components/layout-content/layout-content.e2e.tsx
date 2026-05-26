import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-content e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-layout-content>Content</sm-wc-layout-content>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders with layout-content class', async () => {
    const { root } = await render(<sm-wc-layout-content>Content</sm-wc-layout-content>);
    const shadowRoot = root.shadowRoot;
    const content = shadowRoot.querySelector('.layout-content');
    expect(content).toBeTruthy();
  });
});
