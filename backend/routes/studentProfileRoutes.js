const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const studentProfileController = require('../controllers/studentProfileController');

// POST /api/students -> Create profile
router.post(
    '/',
    protect,
    authorizeRoles('Student'),
    studentProfileController.createProfile
);

// GET /api/students/:id -> Get profile
// Anyone logged in (e.g., Recruiters, Mentors) can view a profile
router.get(
    '/:id',
    protect,
    studentProfileController.getProfile
);

// PUT /api/students/:id -> Update profile
router.put(
    '/:id',
    protect,
    authorizeRoles('Student'),
    studentProfileController.updateProfile
);

module.exports = router;
