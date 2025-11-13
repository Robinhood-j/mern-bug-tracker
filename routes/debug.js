// backend/routes/debug.js
const express = require('express')
const router = express.Router()
const Bug = require('../models/Bug')
const { calculateBugStats, formatBugForDisplay, validateBugSeverity } = require('../utils/bugHelper')

// Debug route to demonstrate intentional bugs
router.get('/bug-stats', async (req, res) => {
  try {
    const bugs = await Bug.find()
    
    // INTENTIONAL: Calling with potential undefined
    const stats = calculateBugStats() // BUG: Missing parameter
    
    res.json(stats)
  } catch (error) {
    console.error('Error in bug-stats:', error)
    // BUG: Not sending proper error response
  }
})

router.get('/formatted-bugs', async (req, res) => {
  try {
    const bugs = await Bug.find()
    
    // INTENTIONAL: Formatting bugs that might have missing properties
    const formattedBugs = bugs.map(bug => {
      // BUG: Not handling potential null bugs from database
      return formatBugForDisplay(bug)
    })
    
    res.json(formattedBugs)
  } catch (error) {
    console.error('Error formatting bugs:', error)
    // BUG: Not handling specific error types
    res.status(500).json({ message: 'Internal server error' })
  }
})

router.post('/validate-bug', async (req, res) => {
  try {
    const { severity, priority } = req.body
    
    // INTENTIONAL: Using buggy validation function
    const validationMessage = validateBugSeverity(severity, priority)
    
    // BUG: validationMessage could be undefined
    res.json({ message: validationMessage })
  } catch (error) {
    console.error('Error validating bug:', error)
    res.status(400).json({ message: 'Validation failed' })
  }
})

// Route to demonstrate common async/await bugs
router.get('/async-bug', async (req, res) => {
  try {
    // BUG: Missing await - will return pending promise
    const bugs = Bug.find({ status: 'open' })
    
    // BUG: Using result without checking if query completed
    res.json({ count: bugs.length })
  } catch (error) {
    console.error('Error in async-bug:', error)
    res.status(500).json({ message: 'Async error' })
  }
})

module.exports = router