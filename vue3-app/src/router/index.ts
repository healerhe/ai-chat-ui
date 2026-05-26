import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import SmWcChatDemo from '@/views/SmWcChatDemo.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/chat'
  },
  {
    path: '/chat',
    name: 'chat-home',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/chat/s/:id',
    name: 'chat-conversation',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/components',
    name: 'components',
    component: () => import('@/views/ComponentsView.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue')
  },
  {
    path: '/a2ui',
    name: 'a2ui',
    component: () => import('@/views/A2uiView.vue')
  },
  {
    path: '/liaokit-demo',
    name: 'liaokit-demo',
    component: () => import('@/views/LiaokitChatDemo.vue')
  },
  {
    path: '/liaokit-demo/s/:id',
    name: 'liaokit-demo-conversation',
    component: () => import('@/views/LiaokitChatDemo.vue')
  },
  {
    path: '/ai-chat-assist-demo',
    name: 'ai-chat-assist-demo',
    component: () => import('@/views/AiChatAssistDemo.vue')
  },
  {
    path: '/sm-wc-chat/:id?',
    name: 'sm-wc-chat-conversation',
    component: SmWcChatDemo,
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
