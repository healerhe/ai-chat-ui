# Vue 3 Application

基于 Vue 3 + TypeScript + Vite 的现代 Web 应用，集成了 Stencil Web Component 组件库。

## 项目结构

```
vue3-app/
├── src/
│   ├── assets/               # 静态资源
│   ├── components/           # Vue 组件
│   │   └── common/           # 通用组件
│   ├── composables/          # 组合式函数
│   ├── styles/               # 全局样式
│   ├── types/                # TypeScript 类型定义
│   ├── App.vue
│   └── main.ts
├── public/
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 开发命令

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 类型检查
npm run type-check

# 运行测试
npm run test

# E2E 测试
npm run test:e2e

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 代码格式化和检查
npm run lint
```

## 使用 Stencil 组件

Stencil 组件会自动注册为自定义元素，可直接在 Vue 模板中使用：

```vue
<script setup lang="ts">
import { onMount } from 'vue'
// Stencil 组件已自动全局注册
</script>

<template>
  <sm-wc-button type="primary">点击我</sm-wc-button>
  <my-card heading="卡片标题">
    <p>卡片内容</p>
  </my-card>
</template>
```

## 代码规范

- 使用 TypeScript 进行类型检查
- 组件使用 `<script setup lang="ts">` 语法
- 样式使用 `<style scoped>` 组件级作用域
- Composables 用于复用逻辑
