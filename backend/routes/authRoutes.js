const express = require('express');
const router = express.Router();

// Import the Auth Controller
const authController = require('../controllers/authController');

// Import the Auth Middleware
const { protect } = require('../middleware/authMiddleware');

// @route   POST /register
// @desc    Register a new user
// @access  Public
router.post('/register', authController.registerUser);

// @route   POST /login
// @desc    Login a user
// @access  Public
router.post('/login', authController.loginUser);

// @route   GET /profile
// @desc    Get logged in user profile
// @access  Private (Protected by JWT middleware)
router.get('/profile', protect, authController.getProfile);

module.exports = router;
