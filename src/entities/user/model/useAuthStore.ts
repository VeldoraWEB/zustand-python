import { create } from 'zustand'

export type AuthUser = {
  id: string
  email: string
  name: string
  avatarId?: number
}

type AuthState = {
  user: AuthUser | null
  token: string | null
  isLoggedIn: boolean
  setUser: (user: AuthUser | null) => void
  setToken: (token: string | null) => void
  updateUserData: (patch: Partial<AuthUser>) => void
  logout: () => void
}

const savedToken = localStorage.getItem('token')

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: savedToken,
  isLoggedIn: Boolean(savedToken),

  setUser: (user) => set({ user, isLoggedIn: Boolean(user) }),

  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
    set({ token, isLoggedIn: Boolean(token) })
  },

  updateUserData: (patch) =>
    set((state) => ({
      user: state.user ? { ...state.user, ...patch } : null,
    })),

  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, isLoggedIn: false })
  },
}))