const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const readinessController = require('../controllers/readinessController');

// POST /api/readiness -> Generate Readiness Score
router.post(
    '/',
    protect,
    authorizeRoles('Student'),
    readinessController.generateReadinessScore
);

// GET /api/readiness/:studentId -> View Readiness Score
router.get(
    '/:studentId',
    protect,
    readinessController.getReadinessScore
);

module.exports = router;
