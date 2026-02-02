const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Demo users storage (in production, use database)
let demoUsers = [
  {
    id: 1,
    name: 'Demo User',
    email: 'demo@amazonclone.com',
    password: 'password123',
    address: '123 Main St, New York, NY 10001'
  }
];

// Demo authentication endpoints
router.post('/register', (req, res) => {
  const { name, email, password, address } = req.body;
  
  // Check if user exists
  const existingUser = demoUsers.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: 'User already exists with this email'
    });
  }

  // Create new user
  const newUser = {
    id: demoUsers.length + 1,
    name,
    email,
    password, // In real app, hash this
    address
  };
  
  demoUsers.push(newUser);

  res.status(201).json({
    success: true,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      address: newUser.address
    }
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Find user
  const user = demoUsers.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password'
    });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address
    }
  });
});

router.get('/me', (req, res) => {
  // For demo, return first user
  const user = demoUsers[0];
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      address: user.address
    }
  });
});

module.exports = router;