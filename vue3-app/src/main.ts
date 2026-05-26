import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './styles/main.css'

// 导入 Lit Web Components（模块导入时自动注册）
import 'lit-components/theme.css'
import 'lit-components'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
