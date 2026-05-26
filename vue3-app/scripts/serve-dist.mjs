/**
 * 使用 http-proxy-middleware 运行 vue3-app build 产物。
 * 使用: pnpm serve:dist 或 node scripts/serve-dist.mjs
 */
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { resolve, extname, join, normalize } from 'node:path'
import { createProxyMiddleware } from 'http-proxy-middleware'

// ============ 配置 ============
const PORT = 3003
const DIST_DIR = resolve(import.meta.dirname, '..', 'dist')
const INDEX_HTML = join(DIST_DIR, 'index.html')
const PROXY_TARGET = 'http://10.10.7.134:8080'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
}

// ============ 代理中间件 (v4 API: context 数组) ============
const proxyMiddleware = createProxyMiddleware({
  target: PROXY_TARGET,
  changeOrigin: false,
  context: ['/api', '/output'],
})

// ============ 匹配是否需要代理 ============
const proxyPathFilter = (pathname) => {
  return pathname.startsWith('/api') || pathname.startsWith('/output')
}

// ============ 静态文件 ============
async function serveStatic(pathname, res) {
  const full = normalize(join(DIST_DIR, pathname))
  if (!full.startsWith(DIST_DIR)) return false
  try {
    const s = await stat(full)
    if (!s.isFile()) return false
    const body = await readFile(full)
    const mime = MIME[extname(full).toLowerCase()] || 'application/octet-stream'
    res.writeHead(200, { 'Content-Type': mime })
    res.end(body)
    return true
  } catch {
    return false
  }
}

async function serveIndex(res) {
  try {
    const body = await readFile(INDEX_HTML)
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(body)
    return true
  } catch {
    return false
  }
}

// ============ 服务 ============
const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  const pathname = decodeURIComponent(url.pathname)

  // 1. 代理 /api、/output 请求
  if (proxyPathFilter(pathname)) {
    return proxyMiddleware(req, res)
  }

  // 2. 静态文件
  if (await serveStatic(pathname, res)) return

  // 3. SPA 回退
  await serveIndex(res)
})

server.listen(PORT, () => {
  console.log(`\n✅ 静态服务已启动: http://localhost:${PORT}`)
  console.log(`📡 API 代理: ${PROXY_TARGET}`)
  console.log(`📂 静态目录: ${DIST_DIR}\n`)
})
