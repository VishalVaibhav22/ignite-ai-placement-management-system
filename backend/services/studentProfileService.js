const StudentProfile = require('../models/StudentProfile');

/**
 * Create a new student profile
 */
const createProfile = async (userId, profileData) => {
    // Business Rule 1: Student can create profile only once
    const existingProfile = await StudentProfile.findOne({ userId });
    if (existingProfile) {
        throw new Error('Profile already exists for this user');
    }

    const profile = await StudentProfile.create({
        userId,
        ...profileData
    });

    return profile;
};

/**
 * Fetch a student profile by User ID
 */
const getProfile = async (targetUserId) => {
    // Fetch profile and populate basic User details (name, email)
    const profile = await StudentProfile.findOne({ userId: targetUserId }).populate('userId', 'name email');
    if (!profile) {
        throw new Error('Profile not found');
    }
    return profile;
};

/**
 * Update a student profile
 */
const updateProfile = async (targetUserId, requesterId, profileData) => {
    // Business Rule 2 & 3: Student can update only their own profile
    if (targetUserId !== requesterId) {
        throw new Error('Forbidden: You can only update your own profile');
    }

    let profile = await StudentProfile.findOne({ userId: targetUserId });
    if (!profile) {
        throw new Error('Profile not found');
    }

    profile = await StudentProfile.findOneAndUpdate(
        { userId: targetUserId },
        profileData,
        { new: true, runValidators: true }
    );

    return profile;
};

module.exports = {
    createProfile,
    getProfile,
    updateProfile
};
