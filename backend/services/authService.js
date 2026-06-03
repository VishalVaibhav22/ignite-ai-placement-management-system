const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/**
 * Generate a JWT token for a user
 * @param {Object} user 
 * @returns {String} JWT token
 */
const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role }, // Payload
        process.env.JWT_SECRET,            // Secret from .env
        { expiresIn: '7d' }                // Token expiration
    );
};

/**
 * Register a new user
 * @param {Object} userData - { name, email, password, role }
 * @returns {Object} user object (without password) and token
 */
const registerUser = async (userData) => {
    const { name, email, password, role } = userData;

    // 1. Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        throw new Error('User already exists with this email');
    }

    // 2. Generate salt and hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create the user in the database
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: role || 'Student'
    });

    // 4. Generate JWT token
    const token = generateToken(user);

    // 5. Return user details and token (excluding password)
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token
    };
};

/**
 * Login a user
 * @param {String} email 
 * @param {String} password 
 * @returns {Object} user object (without password) and token
 */
const loginUser = async (email, password) => {
    // 1. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
        throw new Error('Invalid email or password');
    }

    // 2. Compare provided password with hashed password in database
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Invalid email or password');
    }

    // 3. Generate fresh JWT token
    const token = generateToken(user);

    // 4. Return user details and token (excluding password)
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token
    };
};

module.exports = {
    registerUser,
    loginUser
};
