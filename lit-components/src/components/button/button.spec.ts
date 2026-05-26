import { describe, expect, it } from 'vitest';
import './button';

interface SmWcButtonElement extends HTMLElement {
  loading: boolean;
  updateComplete: Promise<unknown>;
}

describe('sm-wc-button', () => {
  it('renders with default classes', async () => {
    const el = document.createElement('sm-wc-button') as SmWcButtonElement;
    document.body.appendChild(el);
    await el.updateComplete;

    const button = el.shadowRoot?.querySelector('button');
    expect(button?.className).toContain('btn-default');
    expect(button?.className).toContain('btn-medium');
  });

  it('supports loading state', async () => {
    const el = document.createElement('sm-wc-button') as SmWcButtonElement;
    el.loading = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const button = el.shadowRoot?.querySelector('button');
    const spinner = el.shadowRoot?.querySelector('.spinner');
    expect(button?.hasAttribute('disabled')).toBe(true);
    expect(spinner).toBeTruthy();
  });
});