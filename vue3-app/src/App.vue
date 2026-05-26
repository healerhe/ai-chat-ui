<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'

const logo =
  'https://mdn.alipayobjects.com/huamei_iwk9zp/afts/img/A*s5sNRo5LjfQAAAAAAAAAAAAADgCCAQ/fmt.webp'
</script>

<template>
  <sm-wc-default-layout
    :logo="logo"
    title="WebXPro"
    class="layout"
    :left-sider-width="'260px'"
    :right-sider-width="'80px'"
  >
    <div slot="header" class="header">
      <nav class="nav">
        <RouterLink to="/">首页</RouterLink>
        <RouterLink to="/components">组件示例</RouterLink>
        <RouterLink to="/a2ui">A2UI 页面</RouterLink>
        <RouterLink to="/liaokit-demo">Liaokit 示例</RouterLink>
        <RouterLink to="/ai-chat-assist-demo">AiChatAssist 示例</RouterLink>
        <RouterLink to="/sm-wc-chat">chat联调示例</RouterLink>
        <RouterLink to="/about">关于</RouterLink>
      </nav>
    </div>

    <div class="main">
      <RouterView />
    </div>

    <div slot="left" class="left-sidebar-slot">
      <div id="layout-left-sidebar-content" class="left-sidebar-target"></div>
    </div>
    <div slot="right">
      <p style="padding: 16px; text-align: center">工具栏</p>
    </div>
  </sm-wc-default-layout>
</template>

<style scoped>
.layout {
  height: 100%;
  overflow: hidden;
}
.main {
  height: 100%;
  background: #f9fafb;
}

.left-sidebar-slot {
  height: 100%;
}

.left-sidebar-target {
  height: 100%;
}

.left-sidebar-target:empty::before {
  content: '侧边栏';
  display: block;
  padding: 16px;
  text-align: center;
}

.footer {
  text-align: center;
  color: #6b7280;
  font-size: 14px;
}

:deep(.nav) {
  display: flex;
  gap: 24px;
}

:deep(.nav a) {
  color: #d1d5db;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

:deep(.nav a:hover) {
  color: white;
}

:deep(.nav a.router-link-active) {
  color: #3b82f6;
}
</style>
