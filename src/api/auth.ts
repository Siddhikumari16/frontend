import client from './client'
import type { User } from '../types'

interface AuthResponse {
  token: string
  user: User
}

export const apiLogin = async (email: string, password: string): Promise<AuthResponse> => {
  const res = await client.post<AuthResponse>('/auth/login', { email, password })
  return res.data
}

export const apiSignup = async (name: string, email: string, password: string): Promise<AuthResponse> => {
  const res = await client.post<AuthResponse>('/auth/signup', { name, email, password })
  return res.data
}
