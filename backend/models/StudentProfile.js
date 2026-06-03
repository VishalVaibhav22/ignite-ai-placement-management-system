const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true, // Enforces One-to-One relationship
        },
        university: {
            type: String,
            required: true,
        },
        branch: {
            type: String,
            required: true,
        },
        graduationYear: {
            type: Number,
            required: true,
        },
        cgpa: {
            type: Number,
            required: true,
            min: [0, 'CGPA cannot be less than 0'],
            max: [10, 'CGPA cannot be more than 10'],
        },
        skills: {
            type: [String], // Array of strings
            default: [],
        },
        projects: {
            type: Array, // Array for project objects
            default: [],
        },
        resumeUrl: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
