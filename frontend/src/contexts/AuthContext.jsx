// frontend/src/contexts/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

// ✅ ADD THIS: Environment-based API URL
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'
console.log('🔧 API Base URL:', API_URL) // Debug log

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Debug: Log auth state changes
  useEffect(() => {
    console.log('Auth state updated:', { user, loading, error })
  }, [user, loading, error])

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      fetchCurrentUser()
    } else {
      setLoading(false)
    }
  }, [])

  const fetchCurrentUser = async () => {
    try {
      // ✅ UPDATE: Use full API URL
      const response = await axios.get(`${API_URL}/api/auth/me`)
      setUser(response.data.user)
    } catch (error) {
      console.error('Error fetching current user:', error)
      localStorage.removeItem('token')
      delete axios.defaults.headers.common['Authorization']
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      setError('')
      // ✅ UPDATE: Use full API URL
      const response = await axios.post(`${API_URL}/api/auth/login`, { email, password })
      
      const { token, user } = response.data
      localStorage.setItem('token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      setUser(user)
      
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed'
      setError(message)
      return { success: false, message }
    }
  }

  const register = async (userData) => {
    try {
      setError('')
      // ✅ UPDATE: Use full API URL
      const response = await axios.post(`${API_URL}/api/auth/register`, userData)
      
      const { token, user } = response.data
      localStorage.setItem('token', token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
      setUser(user)
      
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed'
      
      // ✅ IMPROVED ERROR HANDLING: Show validation errors
      if (error.response?.data?.errors) {
        const errorMessages = error.response.data.errors.map(err => err.msg).join(', ')
        setError(errorMessages)
        return { success: false, message: errorMessages }
      }
      
      setError(message)
      return { success: false, message }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    delete axios.defaults.headers.common['Authorization']
    setUser(null)
    setError('')
  }

  // ✅ ADD THIS: Clear error method
  const clearError = () => setError('')

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    setError,
    clearError // ✅ NEW: Export clearError method
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}