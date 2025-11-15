import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

const API_BASE = 'https://d775dc29d24a.ngrok-free.app'

export function AuthProvider({ children }){
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState(null)
  const [token, setToken] = useState(null)

  // hydrate token from localStorage (use 'access_token' key consistently)
  useEffect(() => {
    const t = localStorage.getItem('access_token')
    if (t) setToken(t)
  }, [])

  const register = async (payload) => {
    setAuthLoading(true)
    setAuthError(null)
    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const msg = data?.message || data?.error || 'Registration failed'
        throw new Error(msg)
      }
      // Extract token from common shapes
      const accessToken = data?.access_token
        || data?.token
        || data?.accessToken
        || data?.data?.tokens?.access_token
      if (accessToken) {
        localStorage.setItem('access_token', accessToken)
        setToken(accessToken)
      }
      return data
    } catch (err) {
      setAuthError(err.message || 'Registration failed')
      throw err
    } finally {
      setAuthLoading(false)
    }
  }

  const login = async (payload) => {
    setAuthLoading(true)
    setAuthError(null)
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const msg = data?.message || data?.error || 'Login failed'
        throw new Error(msg)
      }
      // Extract token from common shapes
      const accessToken = data?.access_token
        || data?.token
        || data?.accessToken
        || data?.data?.tokens?.access_token
      if (accessToken) {
        localStorage.setItem('access_token', accessToken)
        setToken(accessToken)
      }
      return data
    } catch (err) {
      setAuthError(err.message || 'Login failed')
      throw err
    } finally {
      setAuthLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    setToken(null)
  }

  const isAuthenticated = !!token

  const getProfile = async () => {
    if (!token) throw new Error('Not authenticated')
    setAuthLoading(true)
    setAuthError(null)
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const msg = data?.message || data?.error || 'Failed to load profile'
        throw new Error(msg)
      }
      return data
    } catch (err) {
      setAuthError(err.message || 'Failed to load profile')
      throw err
    } finally {
      setAuthLoading(false)
    }
  }

  const value = useMemo(() => ({ register, login, getProfile, logout, token, isAuthenticated, authLoading, authError }), [token, isAuthenticated, authLoading, authError])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(){
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
