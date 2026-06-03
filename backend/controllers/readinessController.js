const readinessService = require('../services/readinessService');

// @desc    Generate a readiness score based on student profile
// @route   POST /api/readiness
// @access  Private (Student)
const generateReadinessScore = async (req, res) => {
    try {
        const studentId = req.user.id;
        const result = await readinessService.generateReadinessScore(studentId);
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get student readiness score
// @route   GET /api/readiness/:studentId
// @access  Private
const getReadinessScore = async (req, res) => {
    try {
        const studentId = req.params.studentId;
        const result = await readinessService.getReadinessScore(studentId);
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        res.status(404).json({ success: false, message: error.message });
    }
};

module.exports = {
    generateReadinessScore,
    getReadinessScore
};
