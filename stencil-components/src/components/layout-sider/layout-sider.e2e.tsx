import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-sider e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-layout-sider>Sider</sm-wc-layout-sider>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders with layout-sider class', async () => {
    const { root } = await render(<sm-wc-layout-sider>Sider</sm-wc-layout-sider>);
    const shadowRoot = root.shadowRoot;
    const sider = shadowRoot.querySelector('.layout-sider');
    expect(sider).toBeTruthy();
  });

  it('renders collapsed state', async () => {
    const { root } = await render(<sm-wc-layout-sider collapsed={true}>Sider</sm-wc-layout-sider>);
    const shadowRoot = root.shadowRoot;
    const collapsed = shadowRoot.querySelector('.layout-sider-collapsed');
    expect(collapsed).toBeTruthy();
  });

  it('renders collapsible trigger', async () => {
    const { root } = await render(<sm-wc-layout-sider collapsible={true}>Sider</sm-wc-layout-sider>);
    const shadowRoot = root.shadowRoot;
    const trigger = shadowRoot.querySelector('.layout-sider-trigger');
    expect(trigger).toBeTruthy();
  });
});
