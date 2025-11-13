// frontend/src/pages/BugList.jsx
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useBug } from '../contexts/BugContext'

const BugList = () => {
  const { user } = useAuth()
  const { bugs, loading, error, getBugs, deleteBug } = useBug()
  const [filters, setFilters] = useState({
    status: '',
    priority: ''
  })

  useEffect(() => {
    if (user) {
      getBugs(filters)
    }
  }, [user, filters])

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this bug?')) {
      await deleteBug(id)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  if (!user) {
    return (
      <div className="card text-center">
        <h2>Access Denied</h2>
        <p>Please log in to view bugs.</p>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    )
  }

  return (
    <div className="bug-list-page">
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>All Bugs</h2>
          <Link to="/bugs/new" className="btn btn-primary">
            Report New Bug
          </Link>
        </div>

        {/* Filters */}
        <div className="filters grid grid-2" style={{ marginBottom: '2rem' }}>
          <div className="form-group">
            <label className="form-label">Status</label>
            <select 
              className="form-select"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select 
              className="form-select"
              value={filters.priority}
              onChange={(e) => handleFilterChange('priority', e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="error-message" style={{ 
            backgroundColor: '#fed7d7', 
            color: '#c53030', 
            padding: '1rem', 
            borderRadius: '4px',
            marginBottom: '1rem'
          }}>
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && <div className="spinner"></div>}

        {/* Bugs List */}
        {!loading && bugs.length === 0 && (
          <div className="text-center" style={{ padding: '2rem' }}>
            <h3>No bugs found</h3>
            <p>Start by reporting your first bug!</p>
            <Link to="/bugs/new" className="btn btn-primary">
              Report Your First Bug
            </Link>
          </div>
        )}

        {!loading && bugs.length > 0 && (
          <div className="bug-list">
            {bugs.map(bug => (
              <div key={bug._id} className="bug-item">
                <div className="bug-header">
                  <div>
                    <h3 className="bug-title">
                      <Link to={`/bugs/${bug._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {bug.title}
                      </Link>
                    </h3>
                    <p style={{ color: '#666' }}>{bug.description.substring(0, 100)}...</p>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span className={`bug-status status-${bug.status.replace('-', '')}`}>
                      {bug.status}
                    </span>
                    <span className={`priority-${bug.priority}`}>
                      {bug.priority}
                    </span>
                  </div>
                </div>
                
                <div className="bug-meta">
                  <span>Reported by: {bug.reportedBy?.username || 'Unknown'}</span>
                  <span>Created: {new Date(bug.createdAt).toLocaleDateString()}</span>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <Link to={`/bugs/${bug._id}`} className="btn btn-primary">
                    View Details
                  </Link>
                  <Link to={`/bugs/${bug._id}/edit`} className="btn btn-success">
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(bug._id)}
                    className="btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default BugList