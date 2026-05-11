import { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

function loadInitial() {
  try {
    const user = JSON.parse(localStorage.getItem('user'))
    const token = localStorage.getItem('access_token')
    return { user, token }
  } catch {
    return { user: null, token: null }
  }
}

export function AuthProvider({ children }) {
  const [state, setState] = useState(loadInitial)

  const login = useCallback((user, token) => {
    localStorage.setItem('user', JSON.stringify(user))
    localStorage.setItem('access_token', token)
    setState({ user, token })
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('user')
    localStorage.removeItem('access_token')
    setState({ user: null, token: null })
  }, [])

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
