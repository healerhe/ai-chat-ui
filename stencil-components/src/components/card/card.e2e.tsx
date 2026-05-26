import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-card e2e', () => {
  it('renders and has hydrated class', async () => {
    const { root } = await render(<sm-wc-card>Card</sm-wc-card>);
    expect(root).toHaveClass('hydrated');
  });

  it('renders with heading', async () => {
    const { root } = await render(<sm-wc-card heading="Title">Content</sm-wc-card>);
    const shadowRoot = root.shadowRoot;
    const title = shadowRoot.querySelector('.card-title');
    expect(title.textContent).toBe('Title');
  });

  it('renders with shadow class', async () => {
    const { root } = await render(<sm-wc-card shadow>Content</sm-wc-card>);
    const shadowRoot = root.shadowRoot;
    const shadow = shadowRoot.querySelector('.card-shadow');
    expect(shadow).toBeTruthy();
  });

  it('renders hoverable card', async () => {
    const { root } = await render(<sm-wc-card hoverable>Content</sm-wc-card>);
    const shadowRoot = root.shadowRoot;
    const hoverable = shadowRoot.querySelector('.card-hoverable');
    expect(hoverable).toBeTruthy();
  });

  it('renders footer slot content', async () => {
    const { root } = await render(<sm-wc-card>
      Body
      <span slot="footer">Footer</span>
    </sm-wc-card>);
    const shadowRoot = root.shadowRoot;
    const footerSlot = shadowRoot.querySelector("slot[name='footer']");
    expect(footerSlot).toBeTruthy();
    const assignedEl = footerSlot.assignedElements()[0];
    expect(assignedEl.textContent.trim()).toBe('Footer');
  });
});
