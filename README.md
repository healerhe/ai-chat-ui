# Stencil + Vue 3 Web Components 集成项目

webx pro

## 项目结构

```
webx-pro/
├── CLAUDE.md              # 开发规范文档
├── package.json           # 工作区根配置
│
├── stencil-components/    # Web Component 组件库
│   ├── src/
│   │   ├── components/    # 组件目录
│   │   │   ├── button/   # 按钮组件
│   │   │   │   ├── button.tsx
│   │   │   │   ├── button.css
│   │   │   │   └── readme.md
│   │   │   ├── card/
│   │   │   │   ├── card.tsx
│   │   │   │   ├── card.css
│   │   │   │   └── readme.md
│   │   │   ├── layout/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── layout.css
│   │   │   │   └── readme.md
│   │   │   └── ...
│   │   └── index.ts
│   ├── stencil.config.ts
│   ├── tsconfig.json
│   └── package.json
│
└── vue3-app/             # Vue 3 应用
    ├── src/
    │   ├── components/    # Vue 组件
    │   ├── composables/   # 组合式函数
    │   ├── router/        # 路由
    │   ├── views/         # 页面
    │   ├── styles/        # 样式
    │   ├── App.vue
    │   └── main.ts
    ├── tests/             # 测试文件（与 src 同级）
    │   ├── unit/          # 单元测试
    │   │   └── composables/
    │   │       └── useCounter.test.ts
    │   └── e2e/           # E2E 测试
    ├── vite.config.ts
    ├── vitest.config.ts
    ├── tsconfig.json
    └── package.json
```

## 快速开始

```bash
# 安装依赖（从项目根目录）
pnpm install

# 构建组件库
pnpm run build:stencil

# 启动 Vue3 开发服务器
pnpm run dev:vue

# 构建 Vue3 应用
pnpm run build:vue

# 运行测试
pnpm run test:vue

# 同时构建两个项目
pnpm run build
```

### 1. 构建 Stencil 组件库

```bash
cd stencil-components
npm install
npm run build
```

构建完成后，组件将输出到 `dist/` 目录。

### 2. 在 Vue 3 应用中使用

```bash
cd vue3-app
npm install
npm run dev
```
