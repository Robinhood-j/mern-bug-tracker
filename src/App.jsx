// frontend/src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { BugProvider } from './contexts/BugContext'
import ErrorBoundary from './components/ErrorBoundary'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import BugList from './pages/BugList'
import BugForm from './pages/BugForm'
import BugDetails from './pages/BugDetails'
import Dashboard from './pages/Dashboard'
import './index.css'

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BugProvider>
          <Router>
            <div className="App">
              <Header />
              <main className="container">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/bugs" element={<BugList />} />
                  <Route path="/bugs/new" element={<BugForm />} />
                  <Route path="/bugs/:id" element={<BugDetails />} />
                  <Route path="/bugs/:id/edit" element={<BugForm />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
              </main>
            </div>
          </Router>
        </BugProvider>
      </AuthProvider>
    </ErrorBoundary>
  )
}

export default App