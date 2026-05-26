import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-header', () => {
  it('renders with default height', async () => {
    const { root } = await render(<sm-wc-layout-header>Header</sm-wc-layout-header>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-header class="layout-header hydrated">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
        Header
      </sm-wc-layout-header>
    `);
  });

  it('renders with custom height', async () => {
    const { root } = await render(<sm-wc-layout-header height="64px">Header</sm-wc-layout-header>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-header class="layout-header hydrated">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
        Header
      </sm-wc-layout-header>
    `);
  });
});
