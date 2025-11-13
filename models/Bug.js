// backend/models/Bug.js
const mongoose = require('mongoose');

const bugSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'resolved', 'closed'],
    default: 'open'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  stepsToReproduce: [{
    type: String,
    maxlength: [200, 'Step cannot exceed 200 characters']
  }],
  expectedBehavior: {
    type: String,
    maxlength: [500, 'Expected behavior cannot exceed 500 characters']
  },
  actualBehavior: {
    type: String,
    maxlength: [500, 'Actual behavior cannot exceed 500 characters']
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  environment: {
    os: String,
    browser: String,
    version: String
  },
  attachments: [{
    filename: String,
    url: String
  }]
}, {
  timestamps: true
});

// Add indexing for better performance
bugSchema.index({ status: 1, priority: 1 });
bugSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Bug', bugSchema);