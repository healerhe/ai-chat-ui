import { LitElement, css, nothing } from 'lit';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { customElement, property } from 'lit/decorators.js';
import type { IconName } from './types';
import arrowUpSvg from '../../../assets/icons/arrow-up.svg?raw';
import checkSvg from '../../../assets/icons/check.svg?raw';
import chevronDownSvg from '../../../assets/icons/chevron-down.svg?raw';
import copySvg from '../../../assets/icons/copy.svg?raw';
import ellipsisHorizontalSvg from '../../../assets/icons/ellipsis-horizontal.svg?raw';
import plusSvg from '../../../assets/icons/plus.svg?raw';
import messageCirclePlusSvg from '../../../assets/icons/message-circle-plus.svg?raw';
import regenerateSvg from '../../../assets/icons/regenerate.svg?raw';
import stopSvg from '../../../assets/icons/stop.svg?raw';

const ICON_ASSETS: Record<IconName, string> = {
  'arrow-up': arrowUpSvg,
  check: checkSvg,
  'chevron-down': chevronDownSvg,
  copy: copySvg,
  'ellipsis-horizontal': ellipsisHorizontalSvg,
  plus: plusSvg,
  regenerate: regenerateSvg,
  stop: stopSvg,
  'message-circle-plus': messageCirclePlusSvg,
};

@customElement('sm-wc-icon')
export class Icon extends LitElement {
  static readonly styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: inherit;
      line-height: 0;
      flex: 0 0 auto;
    }

    svg {
      display: block;
    }
  `;

  @property({ type: String })
  name: IconName = 'copy';

  @property({ type: Number })
  size = 16;

  @property({ type: String })
  label = '';

  private escapeAttribute(value: string): string {
    return value
      .replaceAll('&', '&amp;')
      .replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  }

  private shouldKeepPaintValue(value: string): boolean {
    return value.trim().toLowerCase() === 'none';
  }

  private normalizePaintAttributes(svg: string): string {
    return svg.replace(
      /\s(fill|stroke)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/gi,
      (fullMatch, attributeName, _rawValue, doubleQuoted, singleQuoted, unquoted) => {
        const paintValue = (doubleQuoted ?? singleQuoted ?? unquoted ?? '').trim();
        if (this.shouldKeepPaintValue(paintValue)) {
          return fullMatch;
        }

        return ` ${String(attributeName).toLowerCase()}="currentColor"`;
      },
    );
  }

  private stripAttributes(rawAttrs: string, attributeNames: readonly string[]): string {
    return attributeNames.reduce((result, attributeName) => {
      const attributePattern = new RegExp(
        String.raw`\s${attributeName}\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)`,
        'gi',
      );
      return result.replace(attributePattern, '');
    }, rawAttrs);
  }

  private withSvgAttributes(svg: string): string {
    const sanitizedSvg = this.normalizePaintAttributes(svg);
    const hasLabel = Boolean(this.label.trim());
    const accessibility = hasLabel
      ? ` role="img" aria-label="${this.escapeAttribute(this.label)}" aria-hidden="false"`
      : ' role="presentation" aria-hidden="true"';

    return sanitizedSvg.replace(/<svg\b([^>]*)>/i, (_, rawAttrs: string) => {
      const normalizedAttrs = this.stripAttributes(rawAttrs, [
        'width',
        'height',
        'fill',
        'stroke',
        'color',
        'role',
        'aria-label',
        'aria-hidden',
        'focusable',
      ]).trim();
      const preservedAttrs = normalizedAttrs ? ` ${normalizedAttrs}` : '';

      return `<svg${preservedAttrs} width="${this.size}" height="${this.size}" fill="currentColor" color="currentColor"${accessibility} focusable="false">`;
    });
  }

  private renderHtml() {
    const iconSvg = ICON_ASSETS[this.name];

    return iconSvg ? unsafeSVG(this.withSvgAttributes(iconSvg)) : nothing;
  }

  render(): unknown {
    return this.renderHtml();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sm-wc-icon': Icon;
  }
}