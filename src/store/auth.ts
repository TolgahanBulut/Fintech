import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const AUTH_KEY = 'fintech-auth'

export type User = {
  id: string
  fullName: string
  email: string
}

type AuthState = {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  login: (user: User, token: string) => void
  logout: () => void
  hydrate: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user, token) =>
        set({ user, token, isAuthenticated: true }),
      logout: () =>
        set({ user: null, token: null, isAuthenticated: false }),
      hydrate: () => {},
    }),
    { name: AUTH_KEY }
  )
)
