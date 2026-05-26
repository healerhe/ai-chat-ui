import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-default-layout e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-default-layout>Content</sm-wc-default-layout>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders with default title', async () => {
    const { root } = await render(<sm-wc-default-layout>Content</sm-wc-default-layout>);
    const shadowRoot = root.shadowRoot;
    const title = shadowRoot.querySelector('.default-layout-title');
    expect(title.textContent).toBe('Default Title');
  });

  it('renders with custom title', async () => {
    const { root } = await render(<sm-wc-default-layout title="Custom Title">Content</sm-wc-default-layout>);
    const shadowRoot = root.shadowRoot;
    const title = shadowRoot.querySelector('.default-layout-title');
    expect(title.textContent).toBe('Custom Title');
  });

  it('renders with logo image', async () => {
    const { root } = await render(<sm-wc-default-layout logo="/logo.png">Content</sm-wc-default-layout>);
    const shadowRoot = root.shadowRoot;
    const logo = shadowRoot.querySelector('.default-layout-logo-img');
    expect(logo).toBeTruthy();
    expect(logo.getAttribute('src')).toBe('/logo.png');
  });
});
