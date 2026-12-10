import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import api from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(!!localStorage.getItem('lh_token'))

  useEffect(() => {
    const token = localStorage.getItem('lh_token')
    if (!token) return
    api
      .get('/auth/me')
      .then((res) => setUser(res.data.user))
      .catch(() => localStorage.removeItem('lh_token'))
      .finally(() => setLoading(false))
  }, [])

  const handleAuth = useCallback((data) => {
    localStorage.setItem('lh_token', data.token)
    setUser(data.user)
    return data.user
  }, [])

  const login = useCallback(
    async (email, password) => handleAuth((await api.post('/auth/login', { email, password })).data),
    [handleAuth]
  )

  const register = useCallback(
    async (payload) => handleAuth((await api.post('/auth/register', payload)).data),
    [handleAuth]
  )

  const logout = useCallback(() => {
    localStorage.removeItem('lh_token')
    setUser(null)
  }, [])

  const updateProfile = useCallback(async (payload) => {
    const res = await api.put('/auth/me', payload)
    setUser(res.data.user)
    return res.data.user
  }, [])

  const value = useMemo(
    () => ({ user, loading, login, register, logout, updateProfile, isAdmin: user?.role === 'admin' }),
    [user, loading, login, register, logout, updateProfile]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
