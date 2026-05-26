import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-button', () => {
  it('renders with default props', async () => {
    const { root } = await render(<sm-wc-button>Default</sm-wc-button>);
    await expect(root).toEqualHtml(`
      <sm-wc-button class="hydrated">
        <mock:shadow-root>
          <button class="btn btn-default btn-medium">
            <span class="btn-content">
              <slot></slot>
            </span>
          </button>
        </mock:shadow-root>
        Default
      </sm-wc-button>
    `);
  });

  it('renders primary button', async () => {
    const { root } = await render(<sm-wc-button type="primary">Primary</sm-wc-button>);
    await expect(root).toEqualHtml(`
      <sm-wc-button class="hydrated">
        <mock:shadow-root>
          <button class="btn btn-primary btn-medium">
            <span class="btn-content">
              <slot></slot>
            </span>
          </button>
        </mock:shadow-root>
        Primary
      </sm-wc-button>
    `);
  });

  it('renders small button', async () => {
    const { root } = await render(<sm-wc-button size="small">Small</sm-wc-button>);
    await expect(root).toEqualHtml(`
      <sm-wc-button class="hydrated">
        <mock:shadow-root>
          <button class="btn btn-default btn-small">
            <span class="btn-content">
              <slot></slot>
            </span>
          </button>
        </mock:shadow-root>
        Small
      </sm-wc-button>
    `);
  });

  it('renders disabled button', async () => {
    const { root } = await render(<sm-wc-button disabled>Disabled</sm-wc-button>);
    await expect(root).toEqualHtml(`
      <sm-wc-button class="hydrated">
        <mock:shadow-root>
          <button class="btn btn-default btn-medium btn-disabled" disabled>
            <span class="btn-content">
              <slot></slot>
            </span>
          </button>
        </mock:shadow-root>
        Disabled
      </sm-wc-button>
    `);
  });

  it('renders loading button', async () => {
    const { root } = await render(<sm-wc-button loading>Loading</sm-wc-button>);
    await expect(root).toEqualHtml(`
      <sm-wc-button class="hydrated">
        <mock:shadow-root>
          <button class="btn btn-default btn-medium btn-loading" disabled>
            <span class="spinner"></span>
            <span class="btn-content">
              <slot></slot>
            </span>
          </button>
        </mock:shadow-root>
        Loading
      </sm-wc-button>
    `);
  });
});
