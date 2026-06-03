const mongoose = require('mongoose');

const skillGapSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        targetRole: {
            type: String,
            required: true,
            enum: ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Analyst'],
        },
        currentSkills: {
            type: [String],
            default: [],
        },
        missingSkills: {
            type: [String],
            default: [],
        },
        recommendedSkills: {
            type: [String],
            default: [],
        },
        analysis: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Business Rule: One Skill Gap record per student *per target role*
// A student can have one analysis for Frontend, and another for Data Analyst, but never two for Frontend.
skillGapSchema.index({ studentId: 1, targetRole: 1 }, { unique: true });

module.exports = mongoose.model('SkillGap', skillGapSchema);
