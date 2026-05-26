/**
 * API 模块统一导出
 */

// 导出 HTTP 客户端方法
export { http, get, post, put, del, patch, upload, download, requestStream } from './request'

// 导出类型
export type {
  ApiResponse,
  ApiPageResponse,
  ApiError,
  RequestConfig,
} from '@/types/utils/request'

export { ApiException } from './request'
