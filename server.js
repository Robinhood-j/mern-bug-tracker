// backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Debug middleware - log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ✅ ADD THIS: Basic health check route (PUT THIS BEFORE OTHER ROUTES)
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Server is running!',
    timestamp: new Date().toISOString(),
    status: 'OK'
  });
});

// ✅ ADD THIS: Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Bug Tracker API is running!',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
      bugs: '/api/bugs'
    },
    timestamp: new Date().toISOString()
  });
});

// Import routes
const bugRoutes = require('./routes/bugs');
const authRoutes = require('./routes/auth');
const errorHandler = require('./middleware/errorHandler');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bugs', bugRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    message: 'Route not found',
    path: req.originalUrl,
    availableEndpoints: [
      'GET /',
      'GET /api/health',
      'POST /api/auth/register',
      'POST /api/auth/login',
      'GET /api/auth/me',
      'GET /api/bugs',
      'POST /api/bugs',
      'GET /api/bugs/:id',
      'PUT /api/bugs/:id',
      'DELETE /api/bugs/:id'
    ]
  });
});

// Database connection with better error handling
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bug-tracker')
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('💡 Tip: Make sure MongoDB is running on your system');
    process.exit(1);
  });

const PORT = process.env.PORT || 5000;

// Debug: Log environment variables
console.log('🔧 Environment:', process.env.NODE_ENV);
console.log('🔧 MongoDB URI:', process.env.MONGODB_URI ? 'Set' : 'Not set');
console.log('🔧 JWT Secret:', process.env.JWT_SECRET ? 'Set' : 'Not set');

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Main URL: http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔍 API Root: http://localhost:${PORT}/`);
});

// Handle server errors
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use!`);
    console.log('💡 Try: killall node OR change PORT in .env file');
  } else {
    console.error('❌ Server error:', err);
  }
});

module.exports = app;