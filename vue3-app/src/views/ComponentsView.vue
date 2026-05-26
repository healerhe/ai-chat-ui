<script setup lang="ts">
import { ref } from 'vue'

const selectedType = ref<'primary' | 'secondary' | 'danger' | 'default'>('primary')
const selectedSize = ref<'small' | 'medium' | 'large'>('medium')
const isDisabled = ref(false)
const isLoading = ref(false)

const cardHeading = ref('卡片标题')
const cardSubheading = ref('这是一段副标题描述')
const cardWidth = ref('320px')
const cardShadow = ref(true)
const cardHoverable = ref(false)

const buttonTypes = ['primary', 'secondary', 'danger', 'default'] as const
const buttonSizes = ['small', 'medium', 'large'] as const
</script>

<template>
  <div class="components-view">
    <h1>组件示例</h1>

    <section class="section">
      <h2>按钮组件 (sm-wc-button)</h2>

      <div class="demo-area">
        <sm-wc-card heading="实时预览" width="400px">
          <div class="preview-area">
            <sm-wc-button
              :type="selectedType"
              :size="selectedSize"
              :disabled="isDisabled"
              :loading="isLoading"
            >
              示例按钮
            </sm-wc-button>
          </div>
        </sm-wc-card>

        <sm-wc-card heading="配置选项" width="400px">
          <div class="config-group">
            <label class="config-label">
              类型 (type)
              <select v-model="selectedType" class="config-select">
                <option v-for="t in buttonTypes" :key="t" :value="t">{{ t }}</option>
              </select>
            </label>

            <label class="config-label">
              尺寸 (size)
              <select v-model="selectedSize" class="config-select">
                <option v-for="s in buttonSizes" :key="s" :value="s">{{ s }}</option>
              </select>
            </label>

            <label class="config-label">
              <input type="checkbox" v-model="isDisabled" />
              禁用 (disabled)
            </label>

            <label class="config-label">
              <input type="checkbox" v-model="isLoading" />
              加载中 (loading)
            </label>
          </div>
        </sm-wc-card>
      </div>
    </section>

    <section class="section">
      <h2>卡片组件 (sm-wc-card)</h2>

      <div class="demo-area">
        <sm-wc-card
          :heading="cardHeading"
          :subheading="cardSubheading"
          :width="cardWidth"
          :shadow="cardShadow"
          :hoverable="cardHoverable"
        >
          <p>这是卡片的内容区域，可以放置任意 HTML 内容。通过右侧配置面板调整卡片属性。</p>
          <div slot="footer" class="card-footer">
            <sm-wc-button type="primary" size="small">确认</sm-wc-button>
            <sm-wc-button type="default" size="small">取消</sm-wc-button>
          </div>
        </sm-wc-card>

        <sm-wc-card heading="配置选项" width="400px">
          <div class="config-group">
            <label class="config-label">
              标题 (heading)
              <input v-model="cardHeading" class="config-input" />
            </label>

            <label class="config-label">
              副标题 (subheading)
              <input v-model="cardSubheading" class="config-input" />
            </label>

            <label class="config-label">
              宽度 (width)
              <input v-model="cardWidth" class="config-input" />
            </label>

            <label class="config-label">
              <input type="checkbox" v-model="cardShadow" />
              阴影 (shadow)
            </label>

            <label class="config-label">
              <input type="checkbox" v-model="cardHoverable" />
              悬浮效果 (hoverable)
            </label>
          </div>
        </sm-wc-card>
      </div>
    </section>
  </div>
</template>

<style scoped>
.components-view {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  color: #1f2937;
  margin: 0 0 32px;
}

.section {
  margin-bottom: 48px;
}

.section h2 {
  color: #374151;
  margin: 0 0 16px;
  font-size: 20px;
}

.demo-area {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}

.preview-area {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80px;
}

.config-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.config-label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 14px;
  color: #6b7280;
}

.config-label:has(input[type="checkbox"]) {
  flex-direction: row;
  align-items: center;
  gap: 8px;
}

.config-select,
.config-input {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  margin-top: 4px;
}

.config-select:focus,
.config-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

.card-footer {
  display: flex;
  gap: 8px;
}
</style>
