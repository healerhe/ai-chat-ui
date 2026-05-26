import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-default-layout', () => {
  it('renders basic layout', async () => {
    const { root } = await render(<sm-wc-default-layout>Content</sm-wc-default-layout>);
    expect(root).toHaveClass('hydrated');
    expect(root).toHaveClass('default-layout');
    
    const shadowRoot = root.shadowRoot;
    expect(shadowRoot.querySelector('sm-wc-layout-header')).toBeTruthy();
    expect(shadowRoot.querySelector('sm-wc-layout-content')).toBeTruthy();
    expect(shadowRoot.querySelector('sm-wc-layout-footer')).toBeTruthy();
    expect(shadowRoot.querySelectorAll('sm-wc-layout-sider').length).toBe(2);
    
    const title = shadowRoot.querySelector('.default-layout-title');
    expect(title.textContent).toContain('Default Title');
  });

  it('renders layout with logo and title', async () => {
    const { root } = await render(<sm-wc-default-layout logo="/logo.png" title="My App">Content</sm-wc-default-layout>);
    expect(root).toHaveClass('hydrated');
    expect(root).toHaveClass('default-layout');
    
    const shadowRoot = root.shadowRoot;
    const logo = shadowRoot.querySelector('.default-layout-logo-img');
    expect(logo).toBeTruthy();
    expect(logo.getAttribute('src')).toBe('/logo.png');
    
    const title = shadowRoot.querySelector('.default-layout-title');
    expect(title.textContent).toBe('My App');
  });
});
