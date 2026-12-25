import { defineStore } from 'pinia'
import type { UserProfile } from '../types'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as UserProfile | null,
    loading: false
  }),
  getters: {
    isAuthenticated: (s) => Boolean(s.user)
  },
  actions: {
    setUser(user: UserProfile | null) {
      this.user = user
    },
    logout() {
      this.user = null
    }
  }
})