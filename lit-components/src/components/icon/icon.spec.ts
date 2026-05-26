import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import './icon';
import type { Icon } from './icon';

describe('sm-wc-icon', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn(async (input: string | URL | Request) => {
      const href =
        typeof input === 'string'
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      const name = href.split('/').pop() ?? '';
      const svgByName: Record<string, string> = {
        'plus.svg': '<svg viewBox="0 0 12 12" width="16" height="16"><path fill="#000" d="M0 0h12v12H0z"/></svg>',
        'copy.svg': '<svg viewBox="0 0 16 16" width="16" height="16"><path fill="#000" d="M0 0h16v16H0z"/></svg>',
        'stop.svg': '<svg viewBox="0 0 1024 1024" width="16" height="16"><path fill="#000" d="M0 0h16v16H0z"/></svg>',
        'arrow-up.svg': '<svg viewBox="0 0 1024 1024" width="16" height="16"><path fill="#000" d="M0 0h16v16H0z"/></svg>',
      };

      const body = svgByName[name];
      if (!body) {
        return {
          ok: false,
          text: async () => '',
        } as Response;
      }

      return {
        ok: true,
        text: async () => body,
      } as Response;
    }));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('renders the requested icon', async () => {
    const el = document.createElement('sm-wc-icon') as Icon;
    el.name = 'plus';
    el.size = 12;

    document.body.appendChild(el);
    await Promise.resolve();
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('viewBox')).toBe('0 0 12 12');
  });

  it('applies accessible label when provided', async () => {
    const el = document.createElement('sm-wc-icon') as Icon;
    el.name = 'copy';
    el.label = '复制';

    document.body.appendChild(el);
    await Promise.resolve();
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('aria-label')).toBe('复制');
    expect(svg?.getAttribute('role')).toBe('img');
  });

  it('replaces root svg size attributes without duplication', async () => {
    const el = document.createElement('sm-wc-icon') as Icon;
    el.name = 'stop';
    el.size = 10;

    document.body.appendChild(el);
    await Promise.resolve();
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    const firstPath = svg?.querySelector('path');

    expect(svg?.getAttribute('width')).toBe('10');
    expect(svg?.getAttribute('height')).toBe('10');
    expect(svg?.getAttribute('color')).toBe('currentColor');
    expect(firstPath?.getAttribute('fill')).toBe('currentColor');

    const openingTag = svg?.outerHTML.slice(0, (svg?.outerHTML.indexOf('>') ?? -1) + 1) ?? '';
    expect((openingTag.match(/\swidth=/g) ?? []).length).toBe(1);
    expect((openingTag.match(/\sheight=/g) ?? []).length).toBe(1);
    expect((openingTag.match(/\scolor=/g) ?? []).length).toBe(1);
  });

  it('applies size to arrow-up icons as well', async () => {
    const el = document.createElement('sm-wc-icon') as Icon;
    el.name = 'arrow-up';
    el.size = 10;

    document.body.appendChild(el);
    await Promise.resolve();
    await el.updateComplete;

    const svg = el.shadowRoot?.querySelector('svg');
    expect(svg?.getAttribute('width')).toBe('10');
    expect(svg?.getAttribute('height')).toBe('10');
  });
});