/**
 * HTTP 客户端封装
 * 基于 fetch 实现，统一错误处理
 */
import type { RequestConfig, ResponseType } from '@/types/utils/request'

/**
 * 自定义 API 错误类
 */
export class ApiException extends Error {
  constructor(
    public readonly code: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message)
    this.name = 'ApiException'
  }
}

/** API 基础地址 - 统一使用本地代理转发 */
export const API_BASE_URL = '/api'

/** 请求超时时间 (ms), 0 表示不超时 */
export const REQUEST_TIMEOUT = 0

export interface HttpResponse<T = unknown> {
  data: T
  status: number
  statusText: string
  headers: Headers
}

interface FetchRequestOptions extends RequestConfig {
  method: string
  data?: unknown
}

export interface RequestStreamOptions<TEvent> extends RequestConfig {
  method: string
  data?: unknown
  onChunk?: (event: TEvent) => void
  onComplete?: (latestEvent: TEvent | undefined, error: Error | null) => void
  onAbortController?: (controller: AbortController) => void
  parseChunk: (chunk: string, carry: string) => { events: TEvent[]; carry: string }
  parseTail?: (carry: string) => TEvent[]
}

function showErrorToast(message: string): void {
  console.error(`[API Error] ${message}`)
}

function buildQueryString(params?: Record<string, unknown>): string {
  if (!params) {
    return ''
  }

  const search = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) {
      continue
    }

    if (typeof value === 'object') {
      search.append(key, JSON.stringify(value))
      continue
    }

    search.append(key, String(value))
  }

  const text = search.toString()
  return text ? `?${text}` : ''
}

function normalizeUrl(url: string, params?: Record<string, unknown>): string {
  const withBase = `${API_BASE_URL}${url}`
  if (!params) {
    return withBase
  }

  const query = buildQueryString(params)
  if (!query) {
    return withBase
  }

  return withBase.includes('?') ? `${withBase}&${query.slice(1)}` : `${withBase}${query}`
}

function parseJsonSafely(text: string): unknown {
  if (!text.trim()) {
    return null
  }

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function getToken(): string | null {
  try {
    return localStorage.getItem('token')
  } catch {
    return null
  }
}

function mergeHeaders(configHeaders?: Record<string, string>, data?: unknown): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...configHeaders,
  }

  if (data instanceof FormData) {
    delete headers['Content-Type']
  }

  const token = getToken()
  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`
  }

  return headers
}

function createAbortSignal(timeout: number, externalSignal?: AbortSignal): {
  signal?: AbortSignal
  cleanup: () => void
} {
  if (!timeout && !externalSignal) {
    return { signal: undefined, cleanup: () => undefined }
  }

  const controller = new AbortController()

  let timeoutId: ReturnType<typeof setTimeout> | undefined
  if (timeout > 0) {
    timeoutId = setTimeout(() => controller.abort(), timeout)
  }

  const onAbort = (): void => controller.abort()
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort()
    } else {
      externalSignal.addEventListener('abort', onAbort)
    }
  }

  return {
    signal: controller.signal,
    cleanup: () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onAbort)
      }
    },
  }
}

async function parseBody<T>(response: Response, responseType: ResponseType): Promise<T> {
  if (responseType === 'blob') {
    return (await response.blob()) as T
  }

  if (responseType === 'arrayBuffer') {
    return (await response.arrayBuffer()) as T
  }

  if (responseType === 'text') {
    return (await response.text()) as T
  }

  const text = await response.text()
  return parseJsonSafely(text) as T
}

function createRequestBody(method: string, data: unknown): BodyInit | undefined {
  if (method.toUpperCase() === 'GET' || data === undefined) {
    return undefined
  }

  if (data instanceof FormData) {
    return data
  }

  return JSON.stringify(data)
}

function createTimeoutMessage(timeout: number): string {
  return timeout > 0 ? '请求超时' : '请求已取消'
}

function normalizeUnknownError(error: unknown, timeout: number): ApiException {
  if (error instanceof ApiException) {
    return error
  }

  if (error instanceof DOMException && error.name === 'AbortError') {
    return new ApiException(-1, createTimeoutMessage(timeout))
  }

  return new ApiException(-1, '网络连接失败，请检查网络', error)
}

function withCacheBuster(method: string, params?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (method.toUpperCase() !== 'GET') {
    return params
  }

  return {
    ...params,
    _t: Date.now(),
  }
}

function shouldShowError(status: number, silent?: boolean, ignoreAuth?: boolean): boolean {
  return !silent && !(status === 401 && ignoreAuth)
}

function handleHttpStatusError(
  response: Response,
  payload: unknown,
  silent?: boolean,
  ignoreAuth?: boolean,
): never {
  const apiError = new ApiException(
    response.status,
    response.statusText || '网络请求失败',
    payload,
  )

  if (shouldShowError(response.status, silent, ignoreAuth)) {
    showErrorToast(apiError.message)
  }

  throw apiError
}

function handleRuntimeError(error: unknown, timeout: number, silent?: boolean): never {
  const normalized = normalizeUnknownError(error, timeout)
  if (!silent) {
    showErrorToast(normalized.message)
  }
  throw normalized
}

export async function requestStream<TEvent>(
  url: string,
  options: RequestStreamOptions<TEvent>,
): Promise<TEvent | undefined> {
  const {
    method,
    data,
    headers: configHeaders,
    params,
    timeout = REQUEST_TIMEOUT,
    signal: externalSignal,
    responseType = 'json',
    silent,
    ignoreAuth,
    onChunk,
    onComplete,
    onAbortController,
    parseChunk,
    parseTail,
  } = options

  const targetUrl = normalizeUrl(url, withCacheBuster(method, params))
  const headers = mergeHeaders(configHeaders, data)

  const controller = new AbortController()
  onAbortController?.(controller)

  let timeoutId: ReturnType<typeof setTimeout> | undefined
  if (timeout > 0) {
    timeoutId = setTimeout(() => controller.abort(), timeout)
  }

  const onExternalAbort = (): void => controller.abort()
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort()
    } else {
      externalSignal.addEventListener('abort', onExternalAbort)
    }
  }

  let latestEvent: TEvent | undefined
  let carry = ''

  const emitEvents = (events: TEvent[]): void => {
    for (const event of events) {
      latestEvent = event
      onChunk?.(event)
    }
  }

  try {
    const response = await fetch(targetUrl, {
      method,
      headers,
      signal: controller.signal,
      body: createRequestBody(method, data),
    })

    if (!response.ok) {
      const payload = await parseBody<unknown>(response, responseType)
      handleHttpStatusError(response, payload, silent, ignoreAuth)
    }

    if (!response.body) {
      onComplete?.(latestEvent, null)
      return latestEvent
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) {
        break
      }

      const chunk = decoder.decode(value, { stream: true })
      const parsed = parseChunk(chunk, carry)
      carry = parsed.carry
      emitEvents(parsed.events)
    }

    const tailChunk = decoder.decode()
    if (tailChunk) {
      const parsed = parseChunk(tailChunk, carry)
      carry = parsed.carry
      emitEvents(parsed.events)
    }

    if (carry.trim() && parseTail) {
      emitEvents(parseTail(carry))
    }

    onComplete?.(latestEvent, null)
    return latestEvent
  } catch (error) {
    const normalized = normalizeUnknownError(error, timeout)
    if (!silent) {
      showErrorToast(normalized.message)
    }
    onComplete?.(latestEvent, normalized)
    throw normalized
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort)
    }
  }
}

async function request<T = unknown, R = HttpResponse<T>>(
  url: string,
  options: FetchRequestOptions,
): Promise<R> {
  const {
    method,
    data,
    headers: configHeaders,
    params,
    timeout = REQUEST_TIMEOUT,
    signal: externalSignal,
    responseType = 'json',
    silent,
    ignoreAuth,
  } = options

  const targetUrl = normalizeUrl(url, withCacheBuster(method, params))
  const headers = mergeHeaders(configHeaders, data)
  const { signal, cleanup } = createAbortSignal(timeout, externalSignal)

  try {
    const response = await fetch(targetUrl, {
      method,
      headers,
      signal,
      body: createRequestBody(method, data),
    })

    const payload = await parseBody<unknown>(response, responseType)

    if (!response.ok) {
      handleHttpStatusError(response, payload, silent, ignoreAuth)
    }

    const business = payload as { code?: number; message?: string; data?: unknown }
    if (
      responseType === 'json' &&
      business &&
      typeof business === 'object' &&
      business.code !== undefined &&
      business.code !== 0 &&
      business.code !== 200
    ) {
      const apiError = new ApiException(
        business.code,
        business.message || '请求失败',
        business.data,
      )
      if (!silent) {
        showErrorToast(apiError.message)
      }
      throw apiError
    }

    const normalizedData =
      responseType === 'json' &&
      business &&
      typeof business === 'object' &&
      business.code !== undefined &&
      'data' in business
        ? (business.data as T)
        : (payload as T)

    return {
      data: normalizedData,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    } as R
  } catch (error) {
    handleRuntimeError(error, timeout, silent)
  } finally {
    cleanup()
  }
}

export const http = {
  get<T = unknown, R = HttpResponse<T>>(url: string, config: RequestConfig = {}): Promise<R> {
    return request<T, R>(url, { ...config, method: 'GET' })
  },
  post<T = unknown, R = HttpResponse<T>>(
    url: string,
    data?: unknown,
    config: RequestConfig = {},
  ): Promise<R> {
    return request<T, R>(url, { ...config, method: 'POST', data })
  },
  put<T = unknown, R = HttpResponse<T>>(
    url: string,
    data?: unknown,
    config: RequestConfig = {},
  ): Promise<R> {
    return request<T, R>(url, { ...config, method: 'PUT', data })
  },
  delete<T = unknown, R = HttpResponse<T>>(url: string, config: RequestConfig = {}): Promise<R> {
    return request<T, R>(url, { ...config, method: 'DELETE' })
  },
  patch<T = unknown, R = HttpResponse<T>>(
    url: string,
    data?: unknown,
    config: RequestConfig = {},
  ): Promise<R> {
    return request<T, R>(url, { ...config, method: 'PATCH', data })
  },
}

/**
 * GET 请求
 */
export async function get<T = unknown>(
  url: string,
  params?: Record<string, unknown>,
  config?: RequestConfig,
): Promise<T> {
  const res = await http.get<T>(url, { ...config, params })
  return res.data
}

/**
 * POST 请求
 */
export async function post<T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig,
): Promise<T> {
  const res = await http.post<T>(url, data, config)
  return res.data
}

/**
 * PUT 请求
 */
export async function put<T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig,
): Promise<T> {
  const res = await http.put<T>(url, data, config)
  return res.data
}

/**
 * DELETE 请求
 */
export async function del<T = unknown>(
  url: string,
  params?: Record<string, unknown>,
  config?: RequestConfig,
): Promise<T> {
  const res = await http.delete<T>(url, { ...config, params })
  return res.data
}

/**
 * PATCH 请求
 */
export async function patch<T = unknown>(
  url: string,
  data?: unknown,
  config?: RequestConfig,
): Promise<T> {
  const res = await http.patch<T>(url, data, config)
  return res.data
}

/**
 * 文件上传
 */
export async function upload<T = unknown>(
  url: string,
  file: File | Blob,
  filename = 'file',
): Promise<T> {
  const formData = new FormData()
  formData.append(filename, file)
  const res = await http.post<T>(url, formData)
  return res.data
}

/**
 * 下载文件
 */
export async function download(url: string, filename?: string): Promise<void> {
  const response = await http.get<Blob>(url, { responseType: 'blob' })
  const blob = response.data
  const downloadUrl = globalThis.URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = downloadUrl
  link.download = filename || 'download'
  document.body.appendChild(link)
  link.click()
  link.remove()
  globalThis.URL.revokeObjectURL(downloadUrl)
}

export type { RequestConfig, ResponseType }
