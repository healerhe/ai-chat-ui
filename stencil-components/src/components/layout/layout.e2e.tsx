import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-layout>Layout</sm-wc-layout>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders with layout class', async () => {
    const { root } = await render(<sm-wc-layout>Content</sm-wc-layout>);
    const shadowRoot = root.shadowRoot;
    const layout = shadowRoot.querySelector('.layout');
    expect(layout).toBeTruthy();
  });

  it('renders with has-sider class when hasSider is true', async () => {
    const { root } = await render(<sm-wc-layout has-sider>Content</sm-wc-layout>);
    const shadowRoot = root.shadowRoot;
    const hasSider = shadowRoot.querySelector('.layout-has-sider');
    expect(hasSider).toBeTruthy();
  });

  it('renders without has-sider class by default', async () => {
    const { root } = await render(<sm-wc-layout>Content</sm-wc-layout>);
    const shadowRoot = root.shadowRoot;
    const hasSider = shadowRoot.querySelector('.layout-has-sider');
    expect(hasSider).toBeNull();
  });
});
