import { describe, expect, it } from 'vitest';
import './layout';
import { SmWcLayout } from './layout';

describe('sm-wc-layout', () => {
  it('renders slot container', async () => {
    const el = document.createElement('sm-wc-layout') as SmWcLayout;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.layout')).toBeTruthy();
  });

  it('reflects has-sider attribute', async () => {
    const el = document.createElement('sm-wc-layout') as SmWcLayout;
    el.hasSider = true;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.hasAttribute('has-sider')).toBe(true);
  });
});