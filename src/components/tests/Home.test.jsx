// frontend/src/pages/__tests__/Home.test.jsx
import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '../../contexts/AuthContext'
import Home from '../Home'

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  )
}

describe('Home Page', () => {
  it('renders welcome message and features', () => {
    renderWithProviders(<Home />)
    
    expect(screen.getByText('🐞 BugTracker')).toBeInTheDocument()
    expect(screen.getByText(/Track, manage, and resolve bugs efficiently/)).toBeInTheDocument()
    
    // Check feature sections
    expect(screen.getByText('🚀 Efficient Tracking')).toBeInTheDocument()
    expect(screen.getByText('👥 Team Collaboration')).toBeInTheDocument()
    expect(screen.getByText('📊 Detailed Reports')).toBeInTheDocument()
  })

  it('shows get started buttons for unauthenticated users', () => {
    renderWithProviders(<Home />)
    
    expect(screen.getByText('Get Started')).toBeInTheDocument()
    expect(screen.getByText('Login')).toBeInTheDocument()
  })
})