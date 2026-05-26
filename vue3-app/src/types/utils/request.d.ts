/** 统一响应结构 */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

/** 分页响应结构 */
export interface ApiPageResponse<T = unknown> {
  code: number
  message: string
  data: {
    list: T[]
    total: number
    page: number
    pageSize: number
  }
}

/** 错误类型 */
export interface ApiError {
  code: number
  message: string
  details?: unknown
}

export type ResponseType = 'json' | 'text' | 'blob' | 'arrayBuffer'

/** 请求配置扩展 */
export interface RequestConfig {
  headers?: Record<string, string>
  params?: Record<string, unknown>
  signal?: AbortSignal
  timeout?: number
  responseType?: ResponseType
  /** 是否显示全局错误提示 */
  silent?: boolean
  /** 是否忽略 401 跳转登录 */
  ignoreAuth?: boolean
}