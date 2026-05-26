# lit-components

Lit 版本 Web Components 组件库，用于替代现有 stencil-components。

## 包含组件

- sm-wc-button
- sm-wc-card
- sm-wc-layout
- sm-wc-layout-header
- sm-wc-layout-content
- sm-wc-layout-footer
- sm-wc-layout-sider
- sm-wc-default-layout

## 使用方式

```ts
import 'lit-components/theme.css';
import 'lit-components';
```

## 本地 Demo

```bash
pnpm --filter lit-components dev
```

启动后访问 `http://localhost:5173/`，入口文件为 `src/demo.ts`。

## 测试

```bash
pnpm --filter lit-components test
```