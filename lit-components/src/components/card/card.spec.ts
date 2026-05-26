import { describe, expect, it } from 'vitest';
import './card';
import { SmWcCard } from './card';

describe('sm-wc-card', () => {
  it('renders body and footer slots', async () => {
    const el = document.createElement('sm-wc-card') as SmWcCard;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.card-body')).toBeTruthy();
    expect(el.shadowRoot?.querySelector('.card-footer')).toBeTruthy();
  });

  it('renders heading and subheading', async () => {
    const el = document.createElement('sm-wc-card') as SmWcCard;
    el.heading = 'Title';
    el.subheading = 'Subtitle';
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.card-title')?.textContent).toContain('Title');
    expect(el.shadowRoot?.querySelector('.card-subtitle')?.textContent).toContain('Subtitle');
  });
});