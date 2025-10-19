import { create } from 'zustand'
import { clearToken, setToken } from './local-storage'
import { User } from './types'

interface AuthState {
  user: User | null
  token: string | null
  setUser: (user: User, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  token: null,
  setUser: (user, token) => {
    setToken(token)
    set({ user, token })
  },
  logout: () => {
    clearToken()
    set({ user: null, token: null })
  },
}))
