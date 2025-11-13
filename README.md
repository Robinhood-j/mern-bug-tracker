# 🐞 MERN Bug Tracker

A comprehensive bug tracking application built with the MERN stack (MongoDB, Express.js, React, Node.js) with full testing and debugging implementation.

## 🚀 Features

- **User Authentication**: Register, login, and manage user sessions
- **Bug Management**: Create, read, update, and delete bugs
- **Advanced Filtering**: Filter bugs by status, priority, and severity
- **Dashboard**: Overview of bug statistics and recent activity
- **Error Handling**: Comprehensive error handling and validation
- **Testing**: Unit, integration, and component tests
- **Debugging**: Built-in debugging examples and tools

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Express Validator
- Jest & Supertest for testing

### Frontend
- React 18
- React Router DOM
- Context API for state management
- Axios for API calls
- React Testing Library & Jest

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend

    Install dependencies:

bash

npm install

    Create environment file:

bash

cp .env.example .env

    Update .env with your configuration:

env

NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bug-tracker
MONGODB_URI_TEST=mongodb://localhost:27017/bug-tracker-test
JWT_SECRET=your_jwt_secret_key_here

    Start the backend server:

bash

# Development
npm run dev

# Production
npm start

Frontend Setup

    Navigate to frontend directory:

bash

cd frontend

    Install dependencies:

bash

npm install

    Start the development server:

bash

npm run dev

The application will be available at:

    Frontend: http://localhost:3000

    Backend API: http://localhost:5000

🧪 Testing
Backend Testing
bash

cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

Frontend Testing
bash

cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

🐛 Debugging
Backend Debugging

    Using Console Logs:

javascript

// Add strategic console logs
console.log('Debug - Bug data:', bug);
console.log('Debug - User ID:', req.user.id);

    Using Node.js Inspector:

bash

npm run dev
# Then open Chrome and navigate to chrome://inspect

    Error Tracking:

    Check server logs for detailed error messages

    Use try-catch blocks with proper error logging

    Implement custom error middleware

Frontend Debugging

    React Developer Tools:

    Install React DevTools browser extension

    Inspect component state and props

    Chrome DevTools:

    Network tab for API call debugging

    Console for error messages and logging

    Sources tab for breakpoint debugging

    Error Boundaries:

    Components are wrapped in error boundaries

    Detailed error information in development mode

Intentional Bugs for Practice

The application includes intentional bugs in:

    backend/utils/bugHelper.js - Logic and validation bugs

    backend/routes/debug.js - API route bugs for debugging practice

To practice debugging:

    Navigate to /api/debug routes

    Use debugging tools to identify issues

    Fix the bugs in the helper functions

📁 Project Structure
text

mern-bug-tracker/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # Express routes
│   ├── middleware/      # Custom middleware
│   ├── tests/           # Backend tests
│   └── utils/           # Utility functions
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── contexts/    # React contexts
│   │   ├── pages/       # Page components
│   │   └── tests/       # Frontend tests
│   └── public/
└── README.md

🔧 API Endpoints
Authentication

    POST /api/auth/register - User registration

    POST /api/auth/login - User login

    GET /api/auth/me - Get current user

Bugs

    GET /api/bugs - Get all bugs (with filtering)

    POST /api/bugs - Create new bug

    GET /api/bugs/:id - Get single bug

    PUT /api/bugs/:id - Update bug

    DELETE /api/bugs/:id - Delete bug

Debug (for practice)

    GET /api/debug/bug-stats - Buggy stats calculation

    GET /api/debug/formatted-bugs - Buggy bug formatting

    POST /api/debug/validate-bug - Buggy validation

🎯 Testing Strategy
Backend Testing

    Unit Tests: Model methods, helper functions

    Integration Tests: API endpoints, database operations

    Mocking: Database calls, external services

Frontend Testing

    Unit Tests: Component rendering, user interactions

    Integration Tests: API calls, state updates

    Mocking: API responses, context providers

Test Coverage

    Aim for 80%+ test coverage

    Critical paths: authentication, bug CRUD operations

    Error scenarios: validation, network failures

🚨 Error Handling
Backend Error Handling

    Express error middleware

    Mongoose validation errors

    JWT authentication errors

    Custom error classes

Frontend Error Handling

    React error boundaries

    API error interception

    User-friendly error messages

    Network error handling

🔒 Security Features

    Password hashing with bcrypt

    JWT token authentication

    Input validation and sanitization

    CORS configuration

    Environment variable protection

📝 Best Practices Implemented
Code Quality

    ESLint configuration

    Consistent code formatting

    Meaningful variable names

    Comprehensive comments

Development

    Hot reloading (frontend and backend)

    Environment-based configuration

    Debugging tools integration

    Comprehensive logging

Testing

    Test-driven development examples

    Mocking external dependencies

    Continuous integration ready

    Coverage reporting

🤝 Contributing

    Fork the repository

    Create a feature branch

    Make your changes

    Add tests for new functionality

    Ensure all tests pass

    Submit a pull request

📄 License

This project is licensed under the MIT License.
🆘 Support

For support and questions:

    Check the debugging section above

    Review test cases for usage examples

    Check server logs for detailed errors

    Use browser developer tools for frontend issues

🎓 Learning Objectives

This project demonstrates:

    MERN stack development

    Comprehensive testing strategies

    Debugging techniques and tools

    Error handling best practices

    API design and development

    React state management

    Database design with MongoDB

    Authentication implementation

text


This completes the comprehensive MERN Bug Tracker application with testing and debugging implementation. The project includes:

✅ **Full-stack MERN application**
✅ **Comprehensive testing (unit, integration, component)**
✅ **Debugging implementation and examples**
✅ **Error handling and boundaries**
✅ **Clean, professional UI**
✅ **Complete documentation**
✅ **Best practices implementation**

The application is ready for development, testing, and debugging practice with intentional bugs included for learning purposes.