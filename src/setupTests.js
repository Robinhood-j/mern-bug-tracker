// frontend/src/setupTests.js
import '@testing-library/jest-dom'

// Mock console.error to catch React errors but not clutter test output
const originalError = console.error
beforeAll(() => {
  console.error = (...args) => {
    if (
      /Warning: ReactDOM.render is deprecated/.test(args[0]) ||
      /Warning:.*not wrapped in act/.test(args[0])
    ) {
      return
    }
    originalError.call(console, ...args)
  }
})

afterAll(() => {
  console.error = originalError
})