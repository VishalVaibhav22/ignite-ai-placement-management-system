const ReadinessScore = require('../models/ReadinessScore');
const StudentProfile = require('../models/StudentProfile');

/**
 * Generate Readiness Score based on MVP rules
 */
const generateReadinessScore = async (studentId) => {
    // 1. Business Rule: Profile must exist
    const profile = await StudentProfile.findOne({ userId: studentId });
    if (!profile) {
        throw new Error('Student Profile must be created before generating a readiness score');
    }

    let score = 0;
    const strengths = [];
    const weaknesses = [];
    const recommendations = [];

    // Rule 1: CGPA > 8 (+30)
    if (profile.cgpa > 8) {
        score += 30;
        strengths.push('Excellent academic performance (CGPA > 8)');
    } else {
        weaknesses.push('CGPA is 8 or below');
        recommendations.push('Focus on academics to raise your CGPA above 8 for better shortlisting chances.');
    }

    // Rule 2: Has SQL skill (+20)
    // Check array case-insensitively
    const hasSql = profile.skills.some(skill => skill.toLowerCase().includes('sql'));
    if (hasSql) {
        score += 20;
        strengths.push('Possesses in-demand database skills (SQL)');
    } else {
        weaknesses.push('Missing database skills');
        recommendations.push('Learn SQL. It is a fundamental requirement for most backend and data roles.');
    }

    // Rule 3: Has Project (+20)
    if (profile.projects && profile.projects.length > 0) {
        score += 20;
        strengths.push('Has practical project experience');
    } else {
        weaknesses.push('No practical projects found');
        recommendations.push('Build and list at least one practical project to demonstrate your coding ability.');
    }

    // Rule 4: Has Resume URL (+30)
    if (profile.resumeUrl) {
        score += 30;
        strengths.push('Resume is uploaded and available');
    } else {
        weaknesses.push('Missing resume');
        recommendations.push('Upload a professional resume so recruiters can review your full background.');
    }

    // Upsert: Create if it doesn't exist, update if it does
    // This allows students to re-generate their score as they improve their profile!
    const readinessRecord = await ReadinessScore.findOneAndUpdate(
        { studentId },
        { score, strengths, weaknesses, recommendations },
        { new: true, upsert: true, runValidators: true }
    );

    return readinessRecord;
};

/**
 * Get Readiness Score
 */
const getReadinessScore = async (studentId) => {
    const scoreRecord = await ReadinessScore.findOne({ studentId });
    if (!scoreRecord) {
        throw new Error('Readiness score not found. Generate it first.');
    }
    return scoreRecord;
};

module.exports = {
    generateReadinessScore,
    getReadinessScore
};
