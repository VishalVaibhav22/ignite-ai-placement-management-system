const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const applicationController = require('../controllers/applicationController');

// POST /api/applications -> Apply
router.post(
    '/',
    protect,
    authorizeRoles('Student'),
    applicationController.applyForJob
);

// GET /api/applications -> Get Applications
router.get(
    '/',
    protect,
    authorizeRoles('Recruiter', 'PlacementOfficer', 'Admin'),
    applicationController.getApplications
);

// PATCH /api/applications/:id/status -> Update Status
router.patch(
    '/:id/status',
    protect,
    authorizeRoles('Recruiter'),
    applicationController.updateApplicationStatus
);

module.exports = router;
