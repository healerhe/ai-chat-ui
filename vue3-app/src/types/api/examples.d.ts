/**
 * API 类型定义 - 示例
 */

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
}

export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  user: User
}
