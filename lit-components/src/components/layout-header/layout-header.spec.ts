import { describe, expect, it } from 'vitest';
import './layout-header';
import { SmWcLayoutHeader } from './layout-header';

describe('sm-wc-layout-header', () => {
  it('renders with default height', async () => {
    const el = document.createElement('sm-wc-layout-header') as SmWcLayoutHeader;
    document.body.appendChild(el);
    await el.updateComplete;

    const header = el.shadowRoot?.querySelector('.layout-header');
    expect(header).toBeTruthy();
    expect(header?.getAttribute('style')).toContain('54px');
  });
});