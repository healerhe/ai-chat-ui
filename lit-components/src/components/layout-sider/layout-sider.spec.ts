import { describe, expect, it, vi } from 'vitest';
import './layout-sider';

interface SmWcLayoutSiderElement extends HTMLElement {
  collapsible: boolean;
  collapsed: boolean;
  updateComplete: Promise<unknown>;
}

describe('sm-wc-layout-sider', () => {
  it('renders base content', async () => {
    const el = document.createElement('sm-wc-layout-sider') as SmWcLayoutSiderElement;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.layout-sider-content')).toBeTruthy();
  });

  it('renders trigger when collapsible', async () => {
    const el = document.createElement('sm-wc-layout-sider') as SmWcLayoutSiderElement;
    el.collapsible = true;
    document.body.appendChild(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.layout-sider-trigger')).toBeTruthy();
  });

  it('emits collapse event when collapsed changes', async () => {
    const el = document.createElement('sm-wc-layout-sider') as SmWcLayoutSiderElement;
    const listener = vi.fn();
    el.addEventListener('collapse', listener as EventListener);
    document.body.appendChild(el);
    el.collapsed = true;
    await el.updateComplete;

    expect(listener).toHaveBeenCalled();
  });
});