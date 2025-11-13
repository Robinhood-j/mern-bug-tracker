// frontend/src/pages/BugForm.jsx
import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useBug } from '../contexts/BugContext'

const BugForm = () => {
  const { user } = useAuth()
  const { createBug, updateBug, currentBug, getBug, clearCurrentBug } = useBug()
  const navigate = useNavigate()
  const { id } = useParams()
  
  const isEditing = Boolean(id)
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    severity: 'medium',
    status: 'open',
    stepsToReproduce: [''],
    expectedBehavior: '',
    actualBehavior: '',
    environment: {
      os: '',
      browser: '',
      version: ''
    }
  })
  
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (isEditing && id) {
      getBug(id)
    }
    
    return () => {
      clearCurrentBug()
    }
  }, [isEditing, id])

  useEffect(() => {
    if (isEditing && currentBug) {
      setFormData({
        title: currentBug.title || '',
        description: currentBug.description || '',
        priority: currentBug.priority || 'medium',
        severity: currentBug.severity || 'medium',
        status: currentBug.status || 'open',
        stepsToReproduce: currentBug.stepsToReproduce || [''],
        expectedBehavior: currentBug.expectedBehavior || '',
        actualBehavior: currentBug.actualBehavior || '',
        environment: currentBug.environment || {
          os: '',
          browser: '',
          version: ''
        }
      })
    }
  }, [currentBug, isEditing])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleEnvironmentChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      environment: {
        ...prev.environment,
        [name]: value
      }
    }))
  }

  const handleStepChange = (index, value) => {
    const newSteps = [...formData.stepsToReproduce]
    newSteps[index] = value
    setFormData(prev => ({
      ...prev,
      stepsToReproduce: newSteps
    }))
  }

  const addStep = () => {
    setFormData(prev => ({
      ...prev,
      stepsToReproduce: [...prev.stepsToReproduce, '']
    }))
  }

  const removeStep = (index) => {
    if (formData.stepsToReproduce.length > 1) {
      const newSteps = formData.stepsToReproduce.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        stepsToReproduce: newSteps
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }
    
    if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters'
    }
    
    if (formData.description.length > 1000) {
      newErrors.description = 'Description must be less than 1000 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    // Filter out empty steps
    const submitData = {
      ...formData,
      stepsToReproduce: formData.stepsToReproduce.filter(step => step.trim() !== '')
    }
    
    let result
    if (isEditing) {
      result = await updateBug(id, submitData)
    } else {
      result = await createBug(submitData)
    }
    
    if (result.success) {
      navigate('/bugs')
    } else {
      // Handle API validation errors
      if (result.errors) {
        const apiErrors = {}
        result.errors.forEach(error => {
          const field = error.path
          apiErrors[field] = error.msg
        })
        setErrors(apiErrors)
      }
    }
  }

  if (!user) {
    return (
      <div className="card text-center">
        <h2>Access Denied</h2>
        <p>Please log in to {isEditing ? 'edit' : 'report'} bugs.</p>
      </div>
    )
  }

  return (
    <div className="bug-form-page">
      <div className="card">
        <div className="card-header">
          <h2>{isEditing ? 'Edit Bug' : 'Report New Bug'}</h2>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-input"
                placeholder="Brief description of the bug"
              />
              {errors.title && <span style={{ color: '#e53e3e', fontSize: '0.875rem' }}>{errors.title}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="form-select"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Severity</label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                className="form-select"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Detailed description of the bug..."
              rows="4"
            />
            {errors.description && <span style={{ color: '#e53e3e', fontSize: '0.875rem' }}>{errors.description}</span>}
          </div>

          {/* Steps to Reproduce */}
          <div className="form-group">
            <label className="form-label">Steps to Reproduce</label>
            {formData.stepsToReproduce.map((step, index) => (
              <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input
                  type="text"
                  value={step}
                  onChange={(e) => handleStepChange(index, e.target.value)}
                  className="form-input"
                  placeholder={`Step ${index + 1}`}
                />
                {formData.stepsToReproduce.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStep(index)}
                    className="btn btn-danger"
                    style={{ padding: '0.5rem' }}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addStep}
              className="btn btn-primary"
            >
              Add Step
            </button>
          </div>

          {/* Behavior */}
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Expected Behavior</label>
              <textarea
                name="expectedBehavior"
                value={formData.expectedBehavior}
                onChange={handleChange}
                className="form-textarea"
                placeholder="What should happen..."
                rows="3"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Actual Behavior</label>
              <textarea
                name="actualBehavior"
                value={formData.actualBehavior}
                onChange={handleChange}
                className="form-textarea"
                placeholder="What actually happens..."
                rows="3"
              />
            </div>
          </div>

          {/* Environment */}
          <div className="form-group">
            <label className="form-label">Environment Details</label>
            <div className="grid grid-3">
              <input
                type="text"
                name="os"
                value={formData.environment.os}
                onChange={handleEnvironmentChange}
                className="form-input"
                placeholder="Operating System"
              />
              <input
                type="text"
                name="browser"
                value={formData.environment.browser}
                onChange={handleEnvironmentChange}
                className="form-input"
                placeholder="Browser"
              />
              <input
                type="text"
                name="version"
                value={formData.environment.version}
                onChange={handleEnvironmentChange}
                className="form-input"
                placeholder="Version"
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Update Bug' : 'Report Bug'}
            </button>
            <button 
              type="button" 
              onClick={() => navigate('/bugs')}
              className="btn btn-danger"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default BugForm