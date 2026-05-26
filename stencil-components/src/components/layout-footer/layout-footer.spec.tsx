import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-footer', () => {
  it('renders with default height', async () => {
    const { root } = await render(<sm-wc-layout-footer>Footer</sm-wc-layout-footer>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-footer class="layout-footer hydrated">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
        Footer
      </sm-wc-layout-footer>
    `);
  });

  it('renders with custom height', async () => {
    const { root } = await render(<sm-wc-layout-footer height="48px">Footer</sm-wc-layout-footer>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-footer class="layout-footer hydrated">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
        Footer
      </sm-wc-layout-footer>
    `);
  });
});
