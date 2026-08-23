import React, { createContext, useContext, useState } from 'react'
import { logoutRequest } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('kb_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const saveUser = (userData) => {
    setUser(userData)
    if (userData) {
      localStorage.setItem('kb_user', JSON.stringify(userData))
    } else {
      localStorage.removeItem('kb_user')
    }
  }

  // Calls POST /api/users/logout to clear the httpOnly cookie, then clears local state
  const logout = async () => {
    try {
      await logoutRequest()
    } catch {
      // Proceed with local logout even if request fails
    }
    saveUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, saveUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
