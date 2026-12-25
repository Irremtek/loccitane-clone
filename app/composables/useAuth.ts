import { useAuthStore } from '../stores/auth'

export const useAuth = () => {
  const auth = useAuthStore()
  const loginDemo = (email: string, displayName = 'İrem') => {
    auth.setUser({
      uid: 'demo-user-1',
      email,
      displayName,
      createdAt: new Date().toISOString()
    })
  }
  return { auth, loginDemo, logout: () => auth.logout() }
}