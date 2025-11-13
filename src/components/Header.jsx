// frontend/src/components/Header.jsx
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Header = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <div className="logo">
            <Link to="/">🐞 BugTracker</Link>
          </div>
          
          <ul className="nav-links">
            {user ? (
              <>
                <li><Link to="/dashboard">Dashboard</Link></li>
                <li><Link to="/bugs">All Bugs</Link></li>
                <li><Link to="/bugs/new">Report Bug</Link></li>
                <li>
                  <span>Welcome, {user.username}</span>
                </li>
                <li>
                  <button 
                    onClick={handleLogout}
                    className="btn btn-danger"
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li><Link to="/login">Login</Link></li>
                <li><Link to="/register">Register</Link></li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header