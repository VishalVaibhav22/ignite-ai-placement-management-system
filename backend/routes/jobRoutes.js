const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const jobController = require('../controllers/jobController');

// POST /api/jobs -> Create Job
router.post(
    '/',
    protect,
    authorizeRoles('Recruiter'),
    jobController.createJob
);

// GET /api/jobs -> View All Jobs
router.get(
    '/',
    protect,
    jobController.getJobs
);

// GET /api/jobs/:id -> View specific Job
router.get(
    '/:id',
    protect,
    jobController.getJobById
);

// PUT /api/jobs/:id -> Update Job
router.put(
    '/:id',
    protect,
    authorizeRoles('Recruiter'),
    jobController.updateJob
);

// DELETE /api/jobs/:id -> Delete Job
router.delete(
    '/:id',
    protect,
    authorizeRoles('Recruiter'),
    jobController.deleteJob
);

module.exports = router;
