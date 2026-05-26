<script setup lang="ts">
import { useCounter } from '@/composables/useCounter'

const { count, doubleCount, increment, decrement, reset } = useCounter()
</script>

<template>
  <div class="about">
    <h1>关于页面</h1>

    <section class="section">
      <h2>项目介绍</h2>
      <sm-wc-card heading="技术栈" width="100%">
        <div class="tech-stack">
          <div class="tech-item">
            <span class="tech-name">Stencil</span>
            <span class="tech-desc">Web Component 组件库构建工具</span>
          </div>
          <div class="tech-item">
            <span class="tech-name">Vue 3</span>
            <span class="tech-desc">渐进式 JavaScript 框架</span>
          </div>
          <div class="tech-item">
            <span class="tech-name">TypeScript</span>
            <span class="tech-desc">类型安全的 JavaScript 超集</span>
          </div>
          <div class="tech-item">
            <span class="tech-name">Vite</span>
            <span class="tech-desc">下一代前端构建工具</span>
          </div>
          <div class="tech-item">
            <span class="tech-name">Pinia</span>
            <span class="tech-desc">Vue 状态管理库</span>
          </div>
          <div class="tech-item">
            <span class="tech-name">Vitest</span>
            <span class="tech-desc">Vite 原生测试框架</span>
          </div>
        </div>
      </sm-wc-card>
    </section>

    <section class="section">
      <h2>Composables 示例</h2>
      <sm-wc-card heading="useCounter" subheading="状态复用示例" width="400px">
        <div class="counter-demo">
          <div class="counter-display">
            <span class="count-label">当前计数:</span>
            <span class="count-value">{{ count }}</span>
          </div>
          <div class="counter-display">
            <span class="count-label">双倍值:</span>
            <span class="count-value">{{ doubleCount }}</span>
          </div>
          <div class="counter-actions">
            <sm-wc-button type="primary" size="small" @click="increment">+1</sm-wc-button>
            <sm-wc-button type="secondary" size="small" @click="decrement">-1</sm-wc-button>
            <sm-wc-button type="danger" size="small" @click="reset">重置</sm-wc-button>
          </div>
        </div>
      </sm-wc-card>
    </section>

    <section class="section">
      <h2>集成说明</h2>
      <sm-wc-card heading="Vue 与 Lit Components 集成" width="100%">
        <div class="integration-steps">
          <ol>
            <li>
              <strong>安装依赖</strong>
              <p>在 Vue 项目中安装 Lit 组件包</p>
              <code>pnpm add lit-components</code>
            </li>
            <li>
              <strong>导入组件</strong>
              <p>在应用入口文件中导入并注册组件</p>
              <pre>import 'lit-components/theme.css'
import 'lit-components'</pre>
            </li>
            <li>
              <strong>使用组件</strong>
              <p>组件会自动注册为自定义元素，可直接在模板中使用</p>
              <pre>&lt;sm-wc-button type="primary"&gt;点击我&lt;/sm-wc-button&gt;
&lt;sm-wc-card heading="标题"&gt;内容&lt;/sm-wc-card&gt;</pre>
            </li>
          </ol>
        </div>
      </sm-wc-card>
    </section>
  </div>
</template>

<style scoped>
.about {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #1f2937;
  margin: 0 0 32px;
}

.section {
  margin-bottom: 32px;
}

.section h2 {
  color: #374151;
  margin: 0 0 16px;
  font-size: 20px;
}

.tech-stack {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.tech-item {
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: #f9fafb;
  border-radius: 8px;
}

.tech-name {
  font-weight: 600;
  color: #3b82f6;
  margin-bottom: 4px;
}

.tech-desc {
  font-size: 14px;
  color: #6b7280;
}

.counter-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.counter-display {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.count-label {
  color: #6b7280;
}

.count-value {
  font-size: 24px;
  font-weight: 600;
  color: #3b82f6;
}

.counter-actions {
  display: flex;
  gap: 8px;
}

.integration-steps ol {
  margin: 0;
  padding-left: 24px;
}

.integration-steps li {
  margin-bottom: 24px;
}

.integration-steps strong {
  color: #1f2937;
}

.integration-steps p {
  color: #6b7280;
  margin: 8px 0;
}

.integration-steps pre {
  background: #1f2937;
  color: #e5e7eb;
  padding: 12px 16px;
  border-radius: 6px;
  overflow-x: auto;
  font-size: 14px;
  margin: 8px 0 0;
}

@media (max-width: 768px) {
  .tech-stack {
    grid-template-columns: 1fr;
  }
}
</style>
