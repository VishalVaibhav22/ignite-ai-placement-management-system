const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const skillGapController = require('../controllers/skillGapController');

// POST /api/skill-gap -> Generate Analysis
router.post(
    '/',
    protect,
    authorizeRoles('Student'),
    skillGapController.generateSkillGap
);

// GET /api/skill-gap/:studentId -> View Analysis
router.get(
    '/:studentId',
    protect,
    skillGapController.getSkillGap
);

module.exports = router;
