<script setup lang="ts">
const kpis = [
  {
    label: '实时 surface',
    value: '1',
    hint: '当前只展示 demo-surface',
  },
  {
    label: '动态更新流',
    value: 'ON',
    hint: '按钮点击后会触发 updateComponents',
  },
  {
    label: '渲染状态',
    value: 'Ready',
    hint: 'A2UI 与 Vue 页面已完成联动',
  },
]

const operations = [
  '创建 surface 并挂载 basicCatalog',
  '通过 A2uiSurface 渲染 root 节点',
  '点击按钮发送第二次 updateComponents',
]
</script>

<template>
  <div class="a2ui-view">
    <section class="hero">
      <p class="eyebrow">A2UI Engine</p>
      <h1>Agent-to-User Interface 底层能力展示</h1>
      <p class="subtitle">
        本页用于展示 A2UI 基础渲染与消息流机制。完整的一句话智能制图交互请前往“
        <code>一句话智能制图</code>”页面体验。
      </p>
    </section>

    <section class="kpi-grid">
      <article v-for="kpi in kpis" :key="kpi.label" class="kpi-card">
        <span class="kpi-label">{{ kpi.label }}</span>
        <strong class="kpi-value">{{ kpi.value }}</strong>
        <p class="kpi-hint">{{ kpi.hint }}</p>
      </article>
    </section>

    <section class="content-grid">
      <sm-wc-card heading="A2UI 集成面板" subheading="Lit + Vue 页面展示" width="100%">
        <sm-wc-a2ui-demo-panel></sm-wc-a2ui-demo-panel>
      </sm-wc-card>

      <sm-wc-card heading="运行摘要" subheading="当前页面状态" width="100%">
        <ul class="ops">
          <li v-for="item in operations" :key="item">{{ item }}</li>
        </ul>
      </sm-wc-card>

      <sm-wc-card heading="说明" subheading="页面使用方式" width="100%">
        <ol class="notes">
          <li>Vue 入口已经导入 <code>lit-components</code>，组件会自动注册。</li>
          <li>点击“更新 A2UI 文案”可以看到 surface 的动态消息更新。</li>
          <li>该示例用来验证 A2UI 在 Vue 页面中的跨框架展示效果。</li>
        </ol>
      </sm-wc-card>
    </section>
  </div>
</template>

<style scoped>
.a2ui-view {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero {
  padding: 24px 0 8px;
}

.eyebrow {
  margin: 0 0 8px;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
}

h1 {
  margin: 0 0 12px;
  color: #111827;
  font-size: 36px;
  line-height: 1.15;
}

.subtitle {
  margin: 0;
  color: #6b7280;
  max-width: 760px;
  line-height: 1.7;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.kpi-card {
  padding: 18px 20px;
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 1), rgba(248, 250, 252, 1));
  border: 1px solid rgba(148, 163, 184, 0.24);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.05);
}

.kpi-label {
  display: block;
  color: #64748b;
  font-size: 13px;
}

.kpi-value {
  display: block;
  margin-top: 10px;
  color: #111827;
  font-size: 30px;
  line-height: 1;
}

.kpi-hint {
  margin: 10px 0 0;
  color: #6b7280;
  line-height: 1.6;
}

.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  align-items: start;
}

.ops {
  margin: 0;
  padding-left: 20px;
  color: #374151;
  line-height: 1.8;
}

.ops li + li {
  margin-top: 10px;
}

.notes {
  margin: 0;
  padding-left: 20px;
  color: #374151;
  line-height: 1.8;
}

.notes li + li {
  margin-top: 12px;
}

@media (max-width: 960px) {
  .kpi-grid {
    grid-template-columns: 1fr;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }
}
</style>
