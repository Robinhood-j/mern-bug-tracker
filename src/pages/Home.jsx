// frontend/src/pages/Home.jsx
import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Home = () => {
  const { user } = useAuth()

  return (
    <div className="home">
      <section className="hero text-center" style={{ padding: '4rem 0' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
          🐞 BugTracker
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#666' }}>
          Track, manage, and resolve bugs efficiently with our comprehensive bug tracking system.
        </p>
        
        {user ? (
          <div>
            <p style={{ marginBottom: '2rem' }}>
              Welcome back, <strong>{user.username}</strong>! Ready to squash some bugs?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/bugs/new" className="btn btn-primary">
                Report New Bug
              </Link>
              <Link to="/bugs" className="btn btn-success">
                View All Bugs
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <p style={{ marginBottom: '2rem' }}>
              Join thousands of developers tracking their issues efficiently.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Link to="/register" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-success">
                Login
              </Link>
            </div>
          </div>
        )}
      </section>

      <section className="features grid grid-3" style={{ marginTop: '4rem' }}>
        <div className="card text-center">
          <h3>🚀 Efficient Tracking</h3>
          <p>Track bugs from discovery to resolution with detailed status updates and priority levels.</p>
        </div>
        
        <div className="card text-center">
          <h3>👥 Team Collaboration</h3>
          <p>Assign bugs to team members and collaborate effectively to resolve issues faster.</p>
        </div>
        
        <div className="card text-center">
          <h3>📊 Detailed Reports</h3>
          <p>Generate comprehensive reports and analytics to understand your project's health.</p>
        </div>
      </section>
    </div>
  )
}

export default Home