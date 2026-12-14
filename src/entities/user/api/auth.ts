import { api } from '@/shared/api/axios'
import { useAuthStore, type AuthUser } from '../model/useAuthStore'

type LoginResponse = {
  access_token: string
  token_type: string
}

export async function login(email: string, password: string): Promise<void> {
  const { data } = await api.post<LoginResponse>('/login', { email, password })
  const store = useAuthStore.getState()
  store.setToken(data.access_token)
  const me = await getMe()
  store.setUser(me)
}

export async function getMe(): Promise<AuthUser> {
  const { data } = await api.get<AuthUser>('/me')
  return data
}