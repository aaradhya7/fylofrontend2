import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../lib/firebase'
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
  resetPassword as firebaseResetPassword,
  fetchUserProfile,
  type UserProfile,
} from '../lib/auth'

interface AuthState {
  user: UserProfile | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  signup: (name: string, username: string, email: string, password: string) => Promise<void>
  loginWithGoogle: () => Promise<void>
  logout: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  clearError: () => void
}

const AuthContext = createContext<AuthState | null>(null)

/** Map Firebase error codes to user-friendly messages */
function getErrorMessage(code: string, err?: unknown): string {
  console.error('[Auth] Error code:', code, 'Full error:', err)
  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered. Try logging in instead.'
    case 'auth/invalid-email':
      return 'Please enter a valid email address.'
    case 'auth/user-not-found':
      return 'No account found with this email.'
    case 'auth/wrong-password':
      return 'Incorrect password. Try again or reset it.'
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please check and try again.'
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.'
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait a moment and try again.'
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed. Please try again.'
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.'
    default:
      return `Something went wrong (${code || 'unknown'}). Please try again.`
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Listen for Firebase auth state changes (persists across refreshes)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const profile = await fetchUserProfile(firebaseUser.uid)
          setUser(profile)
        } catch {
          // Profile fetch failed — still set a basic user from Firebase data
          setUser({
            id: firebaseUser.uid,
            username: firebaseUser.email?.split('@')[0] || 'user',
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'User',
            avatar: firebaseUser.photoURL || null,
            plan: 'free',
            createdAt: Date.now(),
          })
        }
      } else {
        setUser(null)
      }
      setLoading(false)
    })

    return unsubscribe
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    try {
      setError(null)
      setLoading(true)
      const profile = await signInWithEmail(email, password)
      setUser(profile)
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      setError(getErrorMessage(code, err))
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const signup = useCallback(async (name: string, username: string, email: string, password: string) => {
    try {
      setError(null)
      setLoading(true)
      const profile = await signUpWithEmail(name, username, email, password)
      setUser(profile)
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      setError(getErrorMessage(code, err))
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const loginWithGoogle = useCallback(async () => {
    try {
      setError(null)
      setLoading(true)
      const profile = await signInWithGoogle()
      setUser(profile)
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      setError(getErrorMessage(code, err))
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await signOutUser()
      setUser(null)
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      setError(getErrorMessage(code, err))
    }
  }, [])

  const resetPassword = useCallback(async (email: string) => {
    try {
      setError(null)
      await firebaseResetPassword(email)
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      setError(getErrorMessage(code, err))
      throw err
    }
  }, [])

  const clearError = useCallback(() => setError(null), [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        error,
        login,
        signup,
        loginWithGoogle,
        logout,
        resetPassword,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
