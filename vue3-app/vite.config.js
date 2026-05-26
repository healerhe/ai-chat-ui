import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';
export default defineConfig({
    plugins: [
        vue({
            template: {
                compilerOptions: {
                    // 关键:告诉 Vue 编译器哪些标签是自定义元素,不要尝试解析为 Vue 组件
                    isCustomElement: function (tag) { return tag.startsWith('sm-wc-'); }
                }
            }
        })
    ],
    resolve: {
        alias: {
            '@': resolve(__dirname, 'src')
        }
    },
    server: {
        port: 3000,
        open: true,
        proxy: {
            // 将 /api 开头的请求代理到目标服务器
            '^/api': {
                target: 'http://10.10.7.134:8080',
                changeOrigin: false
            },
            '/output': {
                target: 'http://10.10.7.134:8080',
                changeOrigin: false
            }
        }
    },
    build: {
        target: 'es2020',
        sourcemap: true
    }
});
