// backend/tests/unit/bugValidation.test.js
const { validationResult } = require('express-validator')
const { bugValidationRules } = require('../../routes/bugs')

describe('Bug Validation', () => {
  it('should validate correct bug data', async () => {
    const req = {
      body: {
        title: 'Test Bug',
        description: 'This is a test bug description',
        priority: 'high',
        severity: 'medium'
      }
    }

    // Run validation rules
    for (const validation of bugValidationRules) {
      await validation.run(req)
    }

    const errors = validationResult(req)
    expect(errors.isEmpty()).toBe(true)
  })

  it('should reject empty title', async () => {
    const req = {
      body: {
        title: '',
        description: 'Valid description',
        priority: 'high'
      }
    }

    for (const validation of bugValidationRules) {
      await validation.run(req)
    }

    const errors = validationResult(req)
    expect(errors.isEmpty()).toBe(false)
    expect(errors.array()).toContainEqual(
      expect.objectContaining({
        msg: 'Title must be between 1 and 100 characters'
      })
    )
  })

  it('should reject invalid priority', async () => {
    const req = {
      body: {
        title: 'Test Bug',
        description: 'Valid description',
        priority: 'invalid-priority'
      }
    }

    for (const validation of bugValidationRules) {
      await validation.run(req)
    }

    const errors = validationResult(req)
    expect(errors.isEmpty()).toBe(false)
    expect(errors.array()).toContainEqual(
      expect.objectContaining({
        msg: 'Invalid priority level'
      })
    )
  })
})