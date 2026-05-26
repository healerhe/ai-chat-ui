import { describe, expect, it } from 'vitest';
import './layout-footer';
import { SmWcLayoutFooter } from './layout-footer';

describe('sm-wc-layout-footer', () => {
  it('renders with default height', async () => {
    const el = document.createElement('sm-wc-layout-footer') as SmWcLayoutFooter;
    document.body.appendChild(el);
    await el.updateComplete;

    const footer = el.shadowRoot?.querySelector('.layout-footer');
    expect(footer).toBeTruthy();
    expect(footer?.getAttribute('style')).toContain('54px');
  });
});