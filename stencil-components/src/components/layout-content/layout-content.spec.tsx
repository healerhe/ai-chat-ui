import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-layout-content', () => {
  it('renders basic content', async () => {
    const { root } = await render(<sm-wc-layout-content>Content</sm-wc-layout-content>);
    await expect(root).toEqualHtml(`
      <sm-wc-layout-content class="layout-content hydrated">
        <mock:shadow-root>
          <slot></slot>
        </mock:shadow-root>
        Content
      </sm-wc-layout-content>
    `);
  });
});
