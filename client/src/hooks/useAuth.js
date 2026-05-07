import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { getStoredToken, setStoredToken } from '../services/api'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => getStoredToken())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function restoreSession() {
      const storedToken = getStoredToken()

      if (!storedToken) {
        if (isMounted) {
          setToken(null)
          setUser(null)
          setIsLoading(false)
        }
        return
      }

      try {
        const result = await authService.getMe()

        if (isMounted) {
          setToken(storedToken)
          setUser(result.user)
        }
      } catch {
        authService.logout()

        if (isMounted) {
          setToken(null)
          setUser(null)
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    restoreSession()

    return () => {
      isMounted = false
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const result = await authService.login(email, password)

    setToken(result.token)
    setUser(result.user)

    return result
  }, [])

  const register = useCallback(async (email, password) => {
    const result = await authService.register(email, password)

    setStoredToken(result.token)
    setToken(result.token)
    setUser(result.user)

    return result
  }, [])

  const logout = useCallback(() => {
    authService.logout()
    setToken(null)
    setUser(null)
    window.location.hash = 'login'
  }, [])

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, token, isLoading, login, register, logout],
  )

  return createElement(AuthContext.Provider, { value }, children)
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
