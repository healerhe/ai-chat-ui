import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-button e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-button>Button</sm-wc-button>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders primary button', async () => {
    const { root } = await render(<sm-wc-button type="primary">Primary</sm-wc-button>);
    const shadowRoot = root.shadowRoot;
    const btn = shadowRoot.querySelector('.btn-primary');
    expect(btn).toBeTruthy();
  });

  it('renders small button', async () => {
    const { root } = await render(<sm-wc-button size="small">Small</sm-wc-button>);
    const shadowRoot = root.shadowRoot;
    const btn = shadowRoot.querySelector('.btn-small');
    expect(btn).toBeTruthy();
  });

  it('renders disabled button', async () => {
    const { root } = await render(<sm-wc-button disabled>Disabled</sm-wc-button>);
    const shadowRoot = root.shadowRoot;
    const btn = shadowRoot.querySelector('.btn-disabled');
    expect(btn).toBeTruthy();
  });

  it('renders loading button with spinner', async () => {
    const { root } = await render(<sm-wc-button loading>Loading</sm-wc-button>);
    const shadowRoot = root.shadowRoot;
    const btn = shadowRoot.querySelector('.btn-loading');
    const spinner = shadowRoot.querySelector('.spinner');
    expect(btn).toBeTruthy();
    expect(spinner).toBeTruthy();
  });
});
