import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedToken = localStorage.getItem('nexus_token')
    const savedUser = localStorage.getItem('nexus_user')
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (authData) => {
    const { token, ...userInfo } = authData
    setToken(token)
    setUser(userInfo)
    localStorage.setItem('nexus_token', token)
    localStorage.setItem('nexus_user', JSON.stringify(userInfo))
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('nexus_token')
    localStorage.removeItem('nexus_user')
  }

  const isAdmin = () => user?.role === 'ROLE_ADMIN'

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
