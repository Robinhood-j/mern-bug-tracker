// backend/tests/bug.test.js
const request = require('supertest');
const app = require('../server');
const Bug = require('../models/Bug');
const User = require('../models/User');
const mongoose = require('mongoose');

let authToken;
let testUser;
let testBug;

beforeAll(async () => {
  // Connect to test database
  await mongoose.connect(process.env.MONGODB_URI_TEST || 'mongodb://localhost:27017/bug-tracker-test');
  
  // Create test user
  testUser = new User({
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123',
    role: 'tester'
  });
  await testUser.save();
  
  // Login to get token
  const res = await request(app)
    .post('/api/auth/login')
    .send({
      email: 'test@example.com',
      password: 'password123'
    });
  
  authToken = res.body.token;
});

beforeEach(async () => {
  // Create test bug before each test
  testBug = new Bug({
    title: 'Test Bug',
    description: 'This is a test bug description',
    priority: 'high',
    severity: 'medium',
    reportedBy: testUser._id
  });
  await testBug.save();
});

afterEach(async () => {
  // Clean up bugs after each test
  await Bug.deleteMany();
});

afterAll(async () => {
  // Clean up and close connection
  await User.deleteMany();
  await mongoose.connection.close();
});

describe('Bug API', () => {
  // Unit test for validation logic
  describe('Bug Validation', () => {
    it('should require title and description', async () => {
      const bug = new Bug({});
      
      let error;
      try {
        await bug.validate();
      } catch (e) {
        error = e;
      }
      
      expect(error).toBeDefined();
      expect(error.errors.title).toBeDefined();
      expect(error.errors.description).toBeDefined();
    });
  });

  // Integration tests
  describe('GET /api/bugs', () => {
    it('should get all bugs', async () => {
      const res = await request(app)
        .get('/api/bugs')
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(res.status).toBe(200);
      expect(res.body.bugs).toHaveLength(1);
      expect(res.body.bugs[0].title).toBe('Test Bug');
    });
    
    it('should require authentication', async () => {
      const res = await request(app)
        .get('/api/bugs');
      
      expect(res.status).toBe(401);
    });
  });

  describe('POST /api/bugs', () => {
    it('should create a new bug', async () => {
      const newBug = {
        title: 'New Test Bug',
        description: 'New bug description',
        priority: 'medium',
        severity: 'high'
      };
      
      const res = await request(app)
        .post('/api/bugs')
        .set('Authorization', `Bearer ${authToken}`)
        .send(newBug);
      
      expect(res.status).toBe(201);
      expect(res.body.bug.title).toBe('New Test Bug');
      expect(res.body.message).toBe('Bug reported successfully!');
    });
    
    it('should validate required fields', async () => {
      const res = await request(app)
        .post('/api/bugs')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: '' });
      
      expect(res.status).toBe(400);
      expect(res.body.errors).toBeDefined();
    });
  });

  describe('PUT /api/bugs/:id', () => {
    it('should update a bug', async () => {
      const updates = {
        title: 'Updated Bug Title',
        status: 'in-progress'
      };
      
      const res = await request(app)
        .put(`/api/bugs/${testBug._id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updates);
      
      expect(res.status).toBe(200);
      expect(res.body.bug.title).toBe('Updated Bug Title');
      expect(res.body.bug.status).toBe('in-progress');
    });
  });

  describe('DELETE /api/bugs/:id', () => {
    it('should delete a bug', async () => {
      const res = await request(app)
        .delete(`/api/bugs/${testBug._id}`)
        .set('Authorization', `Bearer ${authToken}`);
      
      expect(res.status).toBe(200);
      expect(res.body.message).toBe('Bug deleted successfully');
      
      // Verify bug is deleted
      const bug = await Bug.findById(testBug._id);
      expect(bug).toBeNull();
    });
  });
});

// Mock test example
describe('Bug Helper Functions', () => {
  it('should calculate bug statistics', () => {
    // Mock bug data
    const mockBugs = [
      { status: 'open', priority: 'high' },
      { status: 'in-progress', priority: 'medium' },
      { status: 'open', priority: 'low' }
    ];
    
    // Mock Bug.find()
    jest.spyOn(Bug, 'find').mockResolvedValue(mockBugs);
    
    // Test would continue with statistics calculation
  });
});