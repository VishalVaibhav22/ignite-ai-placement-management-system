const Job = require('../models/Job');

const createJob = async (recruiterId, jobData) => {
    const job = await Job.create({
        recruiterId,
        ...jobData
    });
    return job;
};

const getJobs = async () => {
    // Populate recruiter details so students can see who posted it
    const jobs = await Job.find().populate('recruiterId', 'name email');
    return jobs;
};

const getJobById = async (jobId) => {
    const job = await Job.findById(jobId).populate('recruiterId', 'name email');
    if (!job) {
        throw new Error('Job not found');
    }
    return job;
};

const updateJob = async (jobId, requesterId, jobData) => {
    let job = await Job.findById(jobId);
    if (!job) {
        throw new Error('Job not found');
    }

    // Business Rule 2: Recruiters can update only their own jobs
    if (job.recruiterId.toString() !== requesterId) {
        throw new Error('Forbidden: You can only update your own jobs');
    }

    job = await Job.findByIdAndUpdate(jobId, jobData, { new: true, runValidators: true });
    return job;
};

const deleteJob = async (jobId, requesterId) => {
    const job = await Job.findById(jobId);
    if (!job) {
        throw new Error('Job not found');
    }

    // Business Rule 3: Recruiters can delete only their own jobs
    if (job.recruiterId.toString() !== requesterId) {
        throw new Error('Forbidden: You can only delete your own jobs');
    }

    await job.deleteOne();
    return { id: jobId };
};

module.exports = {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob
};
