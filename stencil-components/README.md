# Stencil Components

Web Component 组件库，基于 Stencil.js 构建。

## 项目结构

```
stencil-components/
├── src/
│   ├── components/           # 组件目录
│   │   ├── my-button/        # 按钮组件
│   │   └── my-card/          # 卡片组件
│   └── index.ts              # 入口文件
├── stencil.config.ts         # Stencil 配置
├── tsconfig.json
└── package.json
```

## 开发命令

```bash
# 安装依赖
npm install

# 开发模式（监听文件变化）
npm run dev

# 构建生产版本
npm run build

# 运行测试
npm test

# E2E 测试
npm run test.e2e

# 生成组件文档
npm run generate
```

## 添加新组件

```bash
# 使用 Stencil CLI 生成组件
npx stencil generate my-new-component
```

## 发布组件库

```bash
npm run build
npm publish
```
