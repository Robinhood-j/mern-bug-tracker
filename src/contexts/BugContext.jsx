// frontend/src/contexts/BugContext.jsx
import React, { createContext, useState, useContext } from 'react'
import axios from 'axios'

const BugContext = createContext()

export const useBug = () => {
  const context = useContext(BugContext)
  if (!context) {
    throw new Error('useBug must be used within a BugProvider')
  }
  return context
}

export const BugProvider = ({ children }) => {
  const [bugs, setBugs] = useState([])
  const [currentBug, setCurrentBug] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Debug: Log bug state changes
  React.useEffect(() => {
    console.log('Bug context state updated:', { 
      bugsCount: bugs.length, 
      currentBug: currentBug ? currentBug.title : 'none',
      loading,
      error 
    })
  }, [bugs, currentBug, loading, error])

  const getBugs = async (filters = {}) => {
    setLoading(true)
    setError('')
    try {
      const params = new URLSearchParams()
      Object.keys(filters).forEach(key => {
        if (filters[key]) params.append(key, filters[key])
      })
      
      const response = await axios.get(`/api/bugs?${params}`)
      setBugs(response.data.bugs)
      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch bugs'
      setError(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }

  const getBug = async (id) => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.get(`/api/bugs/${id}`)
      setCurrentBug(response.data)
      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch bug'
      setError(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }

  const createBug = async (bugData) => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.post('/api/bugs', bugData)
      setBugs(prev => [response.data.bug, ...prev])
      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create bug'
      setError(message)
      return { success: false, message, errors: error.response?.data?.errors }
    } finally {
      setLoading(false)
    }
  }

  const updateBug = async (id, bugData) => {
    setLoading(true)
    setError('')
    try {
      const response = await axios.put(`/api/bugs/${id}`, bugData)
      setBugs(prev => prev.map(bug => 
        bug._id === id ? response.data.bug : bug
      ))
      setCurrentBug(response.data.bug)
      return { success: true, data: response.data }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update bug'
      setError(message)
      return { success: false, message, errors: error.response?.data?.errors }
    } finally {
      setLoading(false)
    }
  }

  const deleteBug = async (id) => {
    setLoading(true)
    setError('')
    try {
      await axios.delete(`/api/bugs/${id}`)
      setBugs(prev => prev.filter(bug => bug._id !== id))
      if (currentBug && currentBug._id === id) {
        setCurrentBug(null)
      }
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete bug'
      setError(message)
      return { success: false, message }
    } finally {
      setLoading(false)
    }
  }

  const clearError = () => setError('')
  const clearCurrentBug = () => setCurrentBug(null)

  const value = {
    bugs,
    currentBug,
    loading,
    error,
    getBugs,
    getBug,
    createBug,
    updateBug,
    deleteBug,
    clearError,
    clearCurrentBug,
    setError
  }

  return (
    <BugContext.Provider value={value}>
      {children}
    </BugContext.Provider>
  )
}