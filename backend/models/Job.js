const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
    {
        recruiterId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        company: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        location: {
            type: String,
            required: true,
        },
        salaryRange: {
            type: String,
        },
        requiredSkills: {
            type: [String],
            default: [],
        },
        experienceLevel: {
            type: String,
        },
        applicationDeadline: {
            type: Date,
        },
        status: {
            type: String,
            enum: ['Open', 'Closed', 'Draft'],
            default: 'Open',
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Job', jobSchema);
