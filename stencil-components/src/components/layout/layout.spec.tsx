import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout', () => {
  it('renders basic layout', async () => {
    const { root } = await render(<sm-wc-layout></sm-wc-layout>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout class="layout hydrated">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </sm-wc-layout>
    `);
  });

  it('renders layout with hasSider', async () => {
    const { root } = await render(<sm-wc-layout has-sider></sm-wc-layout>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout has-sider class="layout layout-has-sider hydrated">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
      </sm-wc-layout>
    `);
  });
});
