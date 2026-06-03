const studentProfileService = require('../services/studentProfileService');

// @desc    Create student profile
// @route   POST /api/students
// @access  Private (Student)
const createProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profile = await studentProfileService.createProfile(userId, req.body);
        res.status(201).json({ success: true, data: profile });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get student profile by User ID
// @route   GET /api/students/:id
// @access  Private
const getProfile = async (req, res) => {
    try {
        const targetUserId = req.params.id;
        const profile = await studentProfileService.getProfile(targetUserId);
        res.status(200).json({ success: true, data: profile });
    } catch (error) {
        res.status(404).json({ success: false, message: error.message });
    }
};

// @desc    Update student profile
// @route   PUT /api/students/:id
// @access  Private (Student)
const updateProfile = async (req, res) => {
    try {
        const targetUserId = req.params.id;
        const requesterId = req.user.id; // From JWT middleware

        const profile = await studentProfileService.updateProfile(targetUserId, requesterId, req.body);
        res.status(200).json({ success: true, data: profile });
    } catch (error) {
        // Send 403 if it's the "Forbidden" error thrown by the service
        const statusCode = error.message.includes('Forbidden') ? 403 : 400;
        res.status(statusCode).json({ success: false, message: error.message });
    }
};

module.exports = {
    createProfile,
    getProfile,
    updateProfile
};
