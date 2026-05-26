import { LoginParams, LoginResult, User } from '@/types/api/examples'
import { get, post, type ApiPageResponse, put } from '@/utils'

/**
 * 用户登录
 */
export function login(params: LoginParams) {
  return post<LoginResult>('/auth/login', params)
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
  return get<User>('/user/info')
}

/**
 * 获取用户列表（分页）
 */
export function getUserList(params: { page: number; pageSize: number }) {
  return get<ApiPageResponse<User>>('/user/list', params)
}

/**
 * 更新用户信息
 */
export function updateUser(id: number, data: Partial<User>) {
  return put<User>(`/user/${id}`, data)
}
