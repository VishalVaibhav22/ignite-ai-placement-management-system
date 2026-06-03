const Application = require('../models/Application');
const Job = require('../models/Job');
const StudentProfile = require('../models/StudentProfile');

/**
 * Apply for a Job
 */
const applyForJob = async (studentId, jobId) => {
    // Business Rule 3: Student Profile must exist before applying
    const profile = await StudentProfile.findOne({ userId: studentId });
    if (!profile) {
        throw new Error('You must create your Student Profile before applying to jobs');
    }

    const job = await Job.findById(jobId);
    if (!job) {
        throw new Error('Job not found');
    }

    // Business Rule 2: Student cannot apply to a Closed job
    if (job.status === 'Closed') {
        throw new Error('This job is closed and no longer accepting applications');
    }

    // Business Rule 1 (Code Check): Student can apply only once
    const existingApp = await Application.findOne({ studentId, jobId });
    if (existingApp) {
        throw new Error('You have already applied to this job');
    }

    const application = await Application.create({
        studentId,
        jobId,
        status: 'Applied' // Default status
    });

    return application;
};

/**
 * Get Applications (For Recruiters, Placement Officers, Admins)
 */
const getApplications = async (requesterId, role) => {
    if (role === 'Recruiter') {
        // Find all jobs owned by this recruiter
        const jobs = await Job.find({ recruiterId: requesterId }).select('_id');
        const jobIds = jobs.map(j => j._id);
        
        // Return only applications that belong to the recruiter's jobs
        return await Application.find({ jobId: { $in: jobIds } })
            .populate('studentId', 'name email')
            .populate('jobId', 'title company status');
    }

    // Admin / PlacementOfficer can see everything
    return await Application.find()
        .populate('studentId', 'name email')
        .populate('jobId', 'title company status');
};

/**
 * Update Application Status (Recruiter only)
 */
const updateApplicationStatus = async (applicationId, recruiterId, newStatus) => {
    const application = await Application.findById(applicationId);
    if (!application) {
        throw new Error('Application not found');
    }

    const job = await Job.findById(application.jobId);
    if (!job) {
        throw new Error('Associated Job not found');
    }

    // Business Rule 6: Recruiters should only update applications belonging to their own jobs
    if (job.recruiterId.toString() !== recruiterId) {
        throw new Error('Forbidden: You can only update applications for jobs you posted');
    }

    const validStatuses = ['Applied', 'Shortlisted', 'Interview', 'Rejected', 'Selected'];
    if (!validStatuses.includes(newStatus)) {
        throw new Error('Invalid status value');
    }

    application.status = newStatus;
    await application.save();

    return application;
};

module.exports = {
    applyForJob,
    getApplications,
    updateApplicationStatus
};
