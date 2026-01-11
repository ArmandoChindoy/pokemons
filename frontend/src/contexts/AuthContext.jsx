import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in from localStorage
    const storedUser = localStorage.getItem('pokemon_user')
    const storedToken = localStorage.getItem('pokemon_token')
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    try {
      const response = await authService.login(username, password)
      
      if (response.success) {
        const userData = { username, token: response.token }
        setUser(userData)
        localStorage.setItem('pokemon_user', JSON.stringify(userData))
        localStorage.setItem('pokemon_token', response.token)
        return { success: true }
      } else {
        return { success: false, error: response.message || 'Invalid credentials' }
      }
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'An error occurred during login' 
      }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('pokemon_user')
    localStorage.removeItem('pokemon_token')
  }

  const isAuthenticated = () => {
    return user !== null && localStorage.getItem('pokemon_token') !== null
  }

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

