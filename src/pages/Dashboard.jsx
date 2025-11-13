// frontend/src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useBug } from '../contexts/BugContext'

const Dashboard = () => {
  const { user } = useAuth()
  const { bugs, getBugs } = useBug()
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    closed: 0
  })

  useEffect(() => {
    if (user) {
      getBugs()
    }
  }, [user])

  useEffect(() => {
    if (bugs.length > 0) {
      const stats = {
        total: bugs.length,
        open: bugs.filter(bug => bug.status === 'open').length,
        inProgress: bugs.filter(bug => bug.status === 'in-progress').length,
        resolved: bugs.filter(bug => bug.status === 'resolved').length,
        closed: bugs.filter(bug => bug.status === 'closed').length
      }
      setStats(stats)
    }
  }, [bugs])

  const recentBugs = bugs.slice(0, 5)

  if (!user) {
    return (
      <div className="card text-center">
        <h2>Access Denied</h2>
        <p>Please log in to view the dashboard.</p>
        <Link to="/login" className="btn btn-primary">Login</Link>
      </div>
    )
  }

  return (
    <div className="dashboard-page">
      <div className="card-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user.username}! Here's an overview of your bugs.</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-5" style={{ marginBottom: '2rem' }}>
        <div className="card text-center">
          <h3>Total</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#667eea' }}>
            {stats.total}
          </p>
        </div>
        
        <div className="card text-center">
          <h3>Open</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e53e3e' }}>
            {stats.open}
          </p>
        </div>
        
        <div className="card text-center">
          <h3>In Progress</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#d69e2e' }}>
            {stats.inProgress}
          </p>
        </div>
        
        <div className="card text-center">
          <h3>Resolved</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#38a169' }}>
            {stats.resolved}
          </p>
        </div>
        
        <div className="card text-center">
          <h3>Closed</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4a5568' }}>
            {stats.closed}
          </p>
        </div>
      </div>

      <div className="grid grid-2" style={{ gap: '2rem' }}>
        {/* Recent Bugs */}
        <div className="card">
          <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Recent Bugs</h3>
            <Link to="/bugs" className="btn btn-primary">View All</Link>
          </div>
          
          {recentBugs.length === 0 ? (
            <div className="text-center" style={{ padding: '2rem' }}>
              <p>No bugs reported yet.</p>
              <Link to="/bugs/new" className="btn btn-primary">Report Your First Bug</Link>
            </div>
          ) : (
            <div className="bug-list">
              {recentBugs.map(bug => (
                <div key={bug._id} className="bug-item">
                  <div className="bug-header">
                    <h4>
                      <Link to={`/bugs/${bug._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        {bug.title}
                      </Link>
                    </h4>
                    <span className={`bug-status status-${bug.status.replace('-', '')}`}>
                      {bug.status}
                    </span>
                  </div>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>
                    {bug.description.substring(0, 100)}...
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#999' }}>
                    <span>Priority: {bug.priority}</span>
                    <span>{new Date(bug.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h3>Quick Actions</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link to="/bugs/new" className="btn btn-primary" style={{ textAlign: 'center' }}>
              🐞 Report New Bug
            </Link>
            <Link to="/bugs" className="btn btn-success" style={{ textAlign: 'center' }}>
              📋 View All Bugs
            </Link>
            <Link to="/bugs?status=open" className="btn btn-danger" style={{ textAlign: 'center' }}>
              🔥 View Open Bugs
            </Link>
            <Link to="/bugs?status=in-progress" className="btn btn-warning" style={{ textAlign: 'center' }}>
              ⚡ View In Progress
            </Link>
          </div>

          {/* User Info */}
          <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '6px' }}>
            <h4>User Information</h4>
            <div style={{ display: 'grid', gap: '0.5rem', marginTop: '1rem' }}>
              <div><strong>Username:</strong> {user.username}</div>
              <div><strong>Email:</strong> {user.email}</div>
              <div><strong>Role:</strong> {user.role}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard