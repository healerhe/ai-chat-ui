import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-sider', () => {
  it('renders basic sider', async () => {
    const { root } = await render(<sm-wc-layout-sider>Sider</sm-wc-layout-sider>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-sider class="layout-sider hydrated">
        <mock:shadow-root>
          <div class="layout-sider-content">
            <slot></slot>
          </div>
        </mock:shadow-root>
        Sider
      </sm-wc-layout-sider>
    `);
  });

  it('renders sider with custom width', async () => {
    const { root } = await render(<sm-wc-layout-sider width="300px">Sider</sm-wc-layout-sider>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-sider class="layout-sider hydrated">
        <mock:shadow-root>
          <div class="layout-sider-content">
            <slot></slot>
          </div>
        </mock:shadow-root>
        Sider
      </sm-wc-layout-sider>
    `);
  });

  it('renders collapsible sider', async () => {
    const { root } = await render(<sm-wc-layout-sider collapsible>Sider</sm-wc-layout-sider>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-sider class="layout-sider hydrated">
        <mock:shadow-root>
          <div class="layout-sider-content">
            <slot></slot>
          </div>
          <div class="layout-sider-trigger">
            <slot name="trigger">
              <span class="layout-sider-arrow">
                <</span>
            </slot>
          </div>
        </mock:shadow-root>
        Sider
      </sm-wc-layout-sider>
    `);
  });

  it('renders collapsed sider', async () => {
    const { root } = await render(<sm-wc-layout-sider collapsible collapsed>Sider</sm-wc-layout-sider>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-sider class="layout-sider layout-sider-collapsed hydrated">
        <mock:shadow-root>
          <div class="layout-sider-content">
            <slot></slot>
          </div>
          <div class="layout-sider-trigger">
            <slot name="trigger">
              <span class="layout-sider-arrow">
                ></span>
            </slot>
          </div>
        </mock:shadow-root>
        Sider
      </sm-wc-layout-sider>
    `);
  });
});
