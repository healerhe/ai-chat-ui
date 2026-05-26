import { describe, expect, it } from 'vitest';
import './layout-content';
import { SmWcLayoutContent } from './layout-content';

describe('sm-wc-layout-content', () => {
  it('renders content container', async () => {
    const el = document.createElement('sm-wc-layout-content') as SmWcLayoutContent;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.layout-content')).toBeTruthy();
  });
});