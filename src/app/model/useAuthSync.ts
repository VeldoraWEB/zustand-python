import { useEffect } from 'react'
import { getMe, useAuthStore } from '@/entities/user'

export function useAuthSync() {
  const token = useAuthStore((s) => s.token)
  const setUser = useAuthStore((s) => s.setUser)
  const logout = useAuthStore((s) => s.logout)

  useEffect(() => {
    if (!token) return
    getMe()
      .then((user) => setUser(user))
      .catch(() => logout())
  }, [token, setUser, logout])
}