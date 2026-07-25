import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'

interface User {
  id: string
  username: string
  email: string
  displayName: string
  avatar?: string
  plan: 'free' | 'premium'
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => void
  signup: (username: string, email: string, password: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthState | null>(null)

const mockUser: User = {
  id: 'u_1',
  username: 'aman',
  email: 'aman@fylo.app',
  displayName: 'Aman Kumar',
  plan: 'free',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback((_email: string, _password: string) => {
    // Mock login — simulate successful auth
    setUser(mockUser)
  }, [])

  const signup = useCallback((_username: string, _email: string, _password: string) => {
    setUser({ ...mockUser, username: _username, email: _email, displayName: _username })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
