// backend/routes/bugs.js
const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Bug = require('../models/Bug');
const auth = require('../middleware/auth');

// Validation rules
const bugValidationRules = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title must be between 1 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Description must be between 1 and 1000 characters'),
  body('priority')
    .isIn(['low', 'medium', 'high', 'critical'])
    .withMessage('Invalid priority level'),
  body('severity')
    .isIn(['low', 'medium', 'high', 'critical'])
    .withMessage('Invalid severity level')
];

// ✅ GET: Get all bugs with filtering and pagination
router.get('/', auth, async (req, res, next) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;
    
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    
    const bugs = await Bug.find(filter)
      .populate('reportedBy', 'username email')
      .populate('assignedTo', 'username email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Bug.countDocuments(filter);
    
    res.json({
      bugs,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    next(error);
  }
});

// ✅ GET: Get single bug
router.get('/:id', auth, async (req, res, next) => {
  try {
    const bug = await Bug.findById(req.params.id)
      .populate('reportedBy', 'username email')
      .populate('assignedTo', 'username email');
    
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    
    res.json(bug);
  } catch (error) {
    next(error);
  }
});

// ✅ POST: Create new bug
router.post('/', [auth, ...bugValidationRules], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const bug = new Bug({
      ...req.body,
      reportedBy: req.user.id
    });
    
    await bug.save();
    await bug.populate('reportedBy', 'username email');
    
    res.status(201).json({
      message: 'Bug reported successfully!',
      bug
    });
  } catch (error) {
    next(error);
  }
});

// ✅ PUT: Update bug
router.put('/:id', [auth, ...bugValidationRules], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    
    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('reportedBy', 'username email')
     .populate('assignedTo', 'username email');
    
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    
    res.json({
      message: 'Bug updated successfully!',
      bug
    });
  } catch (error) {
    next(error);
  }
});

// ✅ DELETE: Delete bug
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    
    res.json({ message: 'Bug deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;