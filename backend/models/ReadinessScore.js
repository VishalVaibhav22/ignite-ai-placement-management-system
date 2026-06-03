const mongoose = require('mongoose');

const readinessScoreSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true, // One score per student
        },
        score: {
            type: Number,
            required: true,
            min: 0,
            max: 100,
        },
        strengths: {
            type: [String],
            default: [],
        },
        weaknesses: {
            type: [String],
            default: [],
        },
        recommendations: {
            type: [String],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('ReadinessScore', readinessScoreSchema);
