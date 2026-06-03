const skillGapService = require('../services/skillGapService');

// @desc    Generate a skill gap analysis
// @route   POST /api/skill-gap
// @access  Private (Student)
const generateSkillGap = async (req, res) => {
    try {
        const studentId = req.user.id;
        const { targetRole } = req.body;
        
        const result = await skillGapService.generateSkillGap(studentId, targetRole);
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get skill gap analyses for a student
// @route   GET /api/skill-gap/:studentId
// @access  Private
const getSkillGap = async (req, res) => {
    try {
        const studentId = req.params.studentId;
        const result = await skillGapService.getSkillGap(studentId);
        res.status(200).json({ success: true, data: result });
    } catch (error) {
        res.status(404).json({ success: false, message: error.message });
    }
};

module.exports = {
    generateSkillGap,
    getSkillGap
};
