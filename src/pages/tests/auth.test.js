// backend/tests/auth.test.js
const request = require('supertest')
const app = require('../server')
const User = require('../models/User')
const mongoose = require('mongoose')

describe('Auth API', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/bug-tracker-test')
  })

  afterEach(async () => {
    await User.deleteMany()
  })

  afterAll(async () => {
    await mongoose.connection.close()
  })

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
        role: 'tester'
      }

      const res = await request(app)
        .post('/api/auth/register')
        .send(userData)

      expect(res.status).toBe(201)
      expect(res.body).toHaveProperty('token')
      expect(res.body).toHaveProperty('user')
      expect(res.body.user.username).toBe('testuser')
      expect(res.body.user.email).toBe('test@example.com')
      expect(res.body.user).not.toHaveProperty('password')
    })

    it('should validate required fields', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          username: '',
          email: 'invalid-email',
          password: '123'
        })

      expect(res.status).toBe(400)
      expect(res.body.errors).toBeDefined()
    })

    it('should not allow duplicate emails or usernames', async () => {
      const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      }

      // First registration
      await request(app)
        .post('/api/auth/register')
        .send(userData)

      // Second registration with same data
      const res = await request(app)
        .post('/api/auth/register')
        .send(userData)

      expect(res.status).toBe(400)
      expect(res.body.message).toContain('already exists')
    })
  })

  describe('POST /api/auth/login', () => {
    beforeEach(async () => {
      // Create a user for login tests
      const user = new User({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      })
      await user.save()
    })

    it('should login with valid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'password123'
        })

      expect(res.status).toBe(200)
      expect(res.body).toHaveProperty('token')
      expect(res.body).toHaveProperty('user')
      expect(res.body.user.email).toBe('test@example.com')
    })

    it('should reject invalid credentials', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'test@example.com',
          password: 'wrongpassword'
        })

      expect(res.status).toBe(401)
      expect(res.body.message).toBe('Invalid credentials')
    })

    it('should validate login input', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'invalid-email',
          password: ''
        })

      expect(res.status).toBe(400)
      expect(res.body.errors).toBeDefined()
    })
  })
})