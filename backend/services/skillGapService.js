const SkillGap = require('../models/SkillGap');
const StudentProfile = require('../models/StudentProfile');

// Predefined MVP skill maps
const ROLE_SKILL_MAPS = {
    'Frontend Developer': ['html', 'css', 'javascript', 'react', 'git'],
    'Backend Developer': ['node.js', 'express', 'mongodb', 'sql', 'git', 'rest apis'],
    'Full Stack Developer': ['html', 'css', 'javascript', 'react', 'node.js', 'express', 'mongodb', 'sql', 'git'],
    'Data Analyst': ['python', 'sql', 'excel', 'tableau', 'statistics'],
};

/**
 * Generate Skill Gap Analysis
 */
const generateSkillGap = async (studentId, targetRole) => {
    // 1. Profile must exist
    const profile = await StudentProfile.findOne({ userId: studentId });
    if (!profile) {
        throw new Error('Student Profile must be created before running a skill gap analysis');
    }

    // 2. Target role must be valid
    if (!targetRole || !ROLE_SKILL_MAPS[targetRole]) {
        throw new Error(`Invalid target role. Allowed roles: ${Object.keys(ROLE_SKILL_MAPS).join(', ')}`);
    }

    // Convert student skills to lowercase for accurate comparison
    const studentSkillsLower = profile.skills.map(s => s.toLowerCase());
    const currentSkills = profile.skills; // Keep original case for saving

    const requiredSkills = ROLE_SKILL_MAPS[targetRole];
    
    // 3. Algorithm: Find required skills that are NOT in student's skills
    const missingSkills = requiredSkills.filter(reqSkill => !studentSkillsLower.includes(reqSkill));
    
    // Recommendations directly map to the missing skills
    const recommendedSkills = [...missingSkills];

    // 4. Generate Analysis String
    let analysis = '';
    if (missingSkills.length === 0) {
        analysis = `Excellent! Your profile indicates you have all the core skills typically required for a ${targetRole} role.`;
    } else if (missingSkills.length <= 2) {
        analysis = `You are very close to being ready for a ${targetRole} role. Focus your efforts on learning ${missingSkills.join(' and ')}.`;
    } else {
        analysis = `You have a significant skill gap for a ${targetRole} role. Start by learning fundamental skills like ${missingSkills[0]} and ${missingSkills[1]}.`;
    }

    // 5. Save Record (Upsert: Update if exists for this targetRole, Create if not)
    const skillGapRecord = await SkillGap.findOneAndUpdate(
        { studentId, targetRole },
        { currentSkills, missingSkills, recommendedSkills, analysis },
        { new: true, upsert: true, runValidators: true }
    );

    return skillGapRecord;
};

/**
 * Get Skill Gap Analysis
 */
const getSkillGap = async (studentId) => {
    // Return an array of all analyses the student has generated (e.g. one for Frontend, one for Backend)
    const records = await SkillGap.find({ studentId });
    if (!records || records.length === 0) {
        throw new Error('No skill gap analysis found for this student. Please generate one first.');
    }
    return records;
};

module.exports = {
    generateSkillGap,
    getSkillGap
};
