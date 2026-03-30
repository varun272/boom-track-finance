import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

function readStoredAuth() {
  const raw = localStorage.getItem('auth')
  if (!raw) return { user: null, token: null }
  try {
    const parsed = JSON.parse(raw)
    return { user: parsed?.user || null, token: parsed?.token || null }
  } catch {
    return { user: null, token: null }
  }
}

export function AuthProvider({ children }) {
  const stored = readStoredAuth()
  const [user, setUser] = useState(stored.user)
  const [token, setToken] = useState(stored.token)

  const value = useMemo(() => {
    function setAuth(nextUser, nextToken) {
      setUser(nextUser)
      setToken(nextToken)
      localStorage.setItem('auth', JSON.stringify({ user: nextUser, token: nextToken }))
    }

    function logout() {
      setUser(null)
      setToken(null)
      localStorage.removeItem('auth')
    }

    return { user, token, isAuthed: Boolean(token && user?._id), setAuth, logout }
  }, [token, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

