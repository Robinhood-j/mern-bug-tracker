// backend/utils/bugHelper.js
// This file contains intentional bugs for debugging practice

/**
 * Calculate bug statistics - INTENTIONAL BUG: Missing null check
 */
const calculateBugStats = (bugs) => {
  // BUG: No null/undefined check for bugs parameter
  const total = bugs.length
  const open = bugs.filter(bug => bug.status === 'open').length
  const inProgress = bugs.filter(bug => bug.status === 'in-progress').length
  
  return {
    total,
    open,
    inProgress,
    openPercentage: (open / total) * 100 // BUG: Potential division by zero
  }
}

/**
 * Format bug for display - INTENTIONAL BUG: Incorrect property access
 */
const formatBugForDisplay = (bug) => {
  // BUG: Accessing properties without checking if bug exists
  return {
    id: bug._id,
    title: bug.title.toUpperCase(), // BUG: Could throw if title is null
    description: bug.description.substring(0, 100), // BUG: Could throw if description is null
    status: bug.status || 'unknown',
    // BUG: Missing required properties that might be used elsewhere
  }
}

/**
 * Validate bug severity - INTENTIONAL BUG: Logic error
 */
const validateBugSeverity = (severity, priority) => {
  // BUG: Incorrect logic - should be && not ||
  if (severity === 'critical' || priority === 'high') {
    return 'This bug requires immediate attention'
  }
  
  // BUG: Missing return statement for other cases
}

module.exports = {
  calculateBugStats,
  formatBugForDisplay,
  validateBugSeverity
}