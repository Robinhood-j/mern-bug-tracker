// frontend/src/components/__tests__/ErrorBoundary.test.jsx
import React from 'react'
import { render, screen } from '@testing-library/react'
import ErrorBoundary from '../ErrorBoundary'

// Component that throws an error
const ProblemChild = ({ shouldThrow = false }) => {
  if (shouldThrow) {
    throw new Error('Error thrown from problem child')
  }
  return <div>No problem here</div>
}

describe('ErrorBoundary', () => {
  beforeEach(() => {
    // Suppress console error for expected error throwing
    jest.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    console.error.mockRestore()
  })

  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('No problem here')).toBeInTheDocument()
  })

  it('renders error message when child throws error', () => {
    render(
      <ErrorBoundary>
        <ProblemChild shouldThrow={true} />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Something went wrong!')).toBeInTheDocument()
    expect(screen.getByText("We're sorry for the inconvenience. Please try refreshing the page.")).toBeInTheDocument()
  })

  it('shows reload button', () => {
    render(
      <ErrorBoundary>
        <ProblemChild shouldThrow={true} />
      </ErrorBoundary>
    )
    
    expect(screen.getByText('Reload Page')).toBeInTheDocument()
  })
})