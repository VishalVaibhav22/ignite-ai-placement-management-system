const jobService = require('../services/jobService');

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private (Recruiter)
const createJob = async (req, res) => {
    try {
        const recruiterId = req.user.id;
        const job = await jobService.createJob(recruiterId, req.body);
        res.status(201).json({ success: true, data: job });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res) => {
    try {
        const jobs = await jobService.getJobs();
        res.status(200).json({ success: true, data: jobs });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get a specific job
// @route   GET /api/jobs/:id
// @access  Private
const getJobById = async (req, res) => {
    try {
        const job = await jobService.getJobById(req.params.id);
        res.status(200).json({ success: true, data: job });
    } catch (error) {
        res.status(404).json({ success: false, message: error.message });
    }
};

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private (Recruiter)
const updateJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const requesterId = req.user.id;
        const job = await jobService.updateJob(jobId, requesterId, req.body);
        res.status(200).json({ success: true, data: job });
    } catch (error) {
        const statusCode = error.message.includes('Forbidden') ? 403 : 400;
        res.status(statusCode).json({ success: false, message: error.message });
    }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private (Recruiter)
const deleteJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const requesterId = req.user.id;
        await jobService.deleteJob(jobId, requesterId);
        res.status(200).json({ success: true, message: 'Job deleted successfully' });
    } catch (error) {
        const statusCode = error.message.includes('Forbidden') ? 403 : 400;
        res.status(statusCode).json({ success: false, message: error.message });
    }
};

module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob
};
