// frontend/src/pages/BugDetails.jsx
import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useBug } from '../contexts/BugContext'

const BugDetails = () => {
  const { user } = useAuth()
  const { currentBug, loading, error, getBug, deleteBug } = useBug()
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    if (id) {
      getBug(id)
    }
  }, [id])

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this bug?')) {
      const result = await deleteBug(id)
      if (result.success) {
        navigate('/bugs')
      }
    }
  }

  const handleStatusUpdate = async (newStatus) => {
    await updateBug(id, { status: newStatus })
  }

  if (!user) {
    return (
      <div className="card text-center">
        <h2>Access Denied</h2>
        <p>Please log in to view bug details.</p>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    )
  }

  if (loading) {
    return <div className="spinner"></div>
  }

  if (error) {
    return (
      <div className="card text-center">
        <h2>Error</h2>
        <p>{error}</p>
        <Link to="/bugs" className="btn btn-primary">Back to Bugs</Link>
      </div>
    )
  }

  if (!currentBug) {
    return (
      <div className="card text-center">
        <h2>Bug Not Found</h2>
        <p>The requested bug could not be found.</p>
        <Link to="/bugs" className="btn btn-primary">Back to Bugs</Link>
      </div>
    )
  }

  return (
    <div className="bug-details-page">
      <div className="card">
        <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Bug Details</h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to={`/bugs/${id}/edit`} className="btn btn-success">
              Edit Bug
            </Link>
            <button onClick={handleDelete} className="btn btn-danger">
              Delete Bug
            </button>
            <Link to="/bugs" className="btn btn-primary">
              Back to List
            </Link>
          </div>
        </div>

        {/* Bug Header */}
        <div style={{ 
          backgroundColor: '#f8f9fa', 
          padding: '1.5rem', 
          borderRadius: '8px',
          marginBottom: '2rem'
        }}>
          <h1 style={{ marginBottom: '1rem' }}>{currentBug.title}</h1>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div>
              <strong>Status:</strong>{' '}
              <span className={`bug-status status-${currentBug.status.replace('-', '')}`}>
                {currentBug.status}
              </span>
            </div>
            <div>
              <strong>Priority:</strong>{' '}
              <span className={`priority-${currentBug.priority}`}>
                {currentBug.priority}
              </span>
            </div>
            <div>
              <strong>Severity:</strong> {currentBug.severity}
            </div>
            <div>
              <strong>Reported by:</strong> {currentBug.reportedBy?.username || 'Unknown'}
            </div>
            <div>
              <strong>Created:</strong> {new Date(currentBug.createdAt).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Quick Status Update */}
        <div className="form-group">
          <label className="form-label">Update Status</label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {['open', 'in-progress', 'resolved', 'closed'].map(status => (
              <button
                key={status}
                type="button"
                onClick={() => handleStatusUpdate(status)}
                className={`btn ${currentBug.status === status ? 'btn-primary' : 'btn-success'}`}
                disabled={currentBug.status === status}
              >
                Mark as {status}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-2" style={{ gap: '2rem' }}>
          {/* Left Column */}
          <div>
            {/* Description */}
            <div className="form-group">
              <label className="form-label">Description</label>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '1rem', 
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                minHeight: '100px'
              }}>
                {currentBug.description || 'No description provided.'}
              </div>
            </div>

            {/* Steps to Reproduce */}
            <div className="form-group">
              <label className="form-label">Steps to Reproduce</label>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '1rem', 
                border: '1px solid #e2e8f0',
                borderRadius: '6px'
              }}>
                {currentBug.stepsToReproduce && currentBug.stepsToReproduce.length > 0 ? (
                  <ol style={{ paddingLeft: '1.5rem' }}>
                    {currentBug.stepsToReproduce.map((step, index) => (
                      <li key={index} style={{ marginBottom: '0.5rem' }}>
                        {step}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p>No steps to reproduce provided.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            {/* Expected vs Actual Behavior */}
            <div className="grid grid-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
              <div className="form-group">
                <label className="form-label">Expected Behavior</label>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1rem', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  minHeight: '100px'
                }}>
                  {currentBug.expectedBehavior || 'Not specified.'}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Actual Behavior</label>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1rem', 
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  minHeight: '100px'
                }}>
                  {currentBug.actualBehavior || 'Not specified.'}
                </div>
              </div>
            </div>

            {/* Environment Details */}
            <div className="form-group">
              <label className="form-label">Environment Details</label>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '1rem', 
                border: '1px solid #e2e8f0',
                borderRadius: '6px'
              }}>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <div><strong>OS:</strong> {currentBug.environment?.os || 'Not specified'}</div>
                  <div><strong>Browser:</strong> {currentBug.environment?.browser || 'Not specified'}</div>
                  <div><strong>Version:</strong> {currentBug.environment?.version || 'Not specified'}</div>
                </div>
              </div>
            </div>

            {/* Additional Metadata */}
            <div className="form-group">
              <label className="form-label">Additional Information</label>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '1rem', 
                border: '1px solid #e2e8f0',
                borderRadius: '6px'
              }}>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <div><strong>Last Updated:</strong> {new Date(currentBug.updatedAt).toLocaleString()}</div>
                  <div><strong>Bug ID:</strong> {currentBug._id}</div>
                  {currentBug.assignedTo && (
                    <div><strong>Assigned To:</strong> {currentBug.assignedTo.username}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BugDetails