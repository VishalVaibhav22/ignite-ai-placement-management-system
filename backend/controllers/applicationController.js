const applicationService = require('../services/applicationService');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (Student)
const applyForJob = async (req, res) => {
    try {
        const studentId = req.user.id;
        const { jobId } = req.body;
        
        const application = await applicationService.applyForJob(studentId, jobId);
        res.status(201).json({ success: true, data: application });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all applications (filtered for recruiter, or all for admin/officer)
// @route   GET /api/applications
// @access  Private (Recruiter, PlacementOfficer, Admin)
const getApplications = async (req, res) => {
    try {
        const requesterId = req.user.id;
        const role = req.user.role;
        
        const applications = await applicationService.getApplications(requesterId, role);
        res.status(200).json({ success: true, data: applications });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update application status
// @route   PATCH /api/applications/:id/status
// @access  Private (Recruiter)
const updateApplicationStatus = async (req, res) => {
    try {
        const applicationId = req.params.id;
        const recruiterId = req.user.id;
        const { status } = req.body;

        const application = await applicationService.updateApplicationStatus(applicationId, recruiterId, status);
        res.status(200).json({ success: true, data: application });
    } catch (error) {
        const statusCode = error.message.includes('Forbidden') ? 403 : 400;
        res.status(statusCode).json({ success: false, message: error.message });
    }
};

module.exports = {
    applyForJob,
    getApplications,
    updateApplicationStatus
};
