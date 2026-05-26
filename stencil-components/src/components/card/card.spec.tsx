import { render, h, describe, it, expect } from '@stencil/vitest';

describe('sm-wc-card', () => {
  it('renders basic card', async () => {
    const { root } = await render(<sm-wc-card>Card Content</sm-wc-card>);
    await expect(root).toEqualHtml(`
      <sm-wc-card class="hydrated">
        <mock:shadow-root>
          <div class="card card-shadow">
            <div class="card-body">
              <slot></slot>
            </div>
            <div class="card-footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </mock:shadow-root>
        Card Content
      </sm-wc-card>
    `);
  });

  it('renders card with heading', async () => {
    const { root } = await render(<sm-wc-card heading="Title">Content</sm-wc-card>);
    await expect(root).toEqualHtml(`
      <sm-wc-card class="hydrated">
        <mock:shadow-root>
          <div class="card card-shadow">
            <div class="card-header">
              <h3 class="card-title">
                Title
              </h3>
            </div>
            <div class="card-body">
              <slot></slot>
            </div>
            <div class="card-footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </mock:shadow-root>
        Content
      </sm-wc-card>
    `);
  });

  it('renders card with heading and subheading', async () => {
    const { root } = await render(<sm-wc-card heading="Title" subheading="Subtitle">Content</sm-wc-card>);
    await expect(root).toEqualHtml(`
      <sm-wc-card class="hydrated">
        <mock:shadow-root>
          <div class="card card-shadow">
            <div class="card-header">
              <h3 class="card-title">
                Title
              </h3>
              <p class="card-subtitle">
                Subtitle
              </p>
            </div>
            <div class="card-body">
              <slot></slot>
            </div>
            <div class="card-footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </mock:shadow-root>
        Content
      </sm-wc-card>
    `);
  });

  it('renders card without shadow', async () => {
    const { root } = await render(<sm-wc-card shadow={false}>No Shadow</sm-wc-card>);
    await expect(root).toEqualHtml(`
      <sm-wc-card class="hydrated">
        <mock:shadow-root>
          <div class="card">
            <div class="card-body">
              <slot></slot>
            </div>
            <div class="card-footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </mock:shadow-root>
        No Shadow
      </sm-wc-card>
    `);
  });

  it('renders hoverable card', async () => {
    const { root } = await render(<sm-wc-card hoverable>Hoverable</sm-wc-card>);
    await expect(root).toEqualHtml(`
      <sm-wc-card class="hydrated">
        <mock:shadow-root>
          <div class="card card-shadow card-hoverable">
            <div class="card-body">
              <slot></slot>
            </div>
            <div class="card-footer">
              <slot name="footer"></slot>
            </div>
          </div>
        </mock:shadow-root>
        Hoverable
      </sm-wc-card>
    `);
  });
});
