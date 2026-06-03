const authService = require('../services/authService');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const registerUser = async (req, res) => {
    try {
        // Pass the request body data to the Service layer
        const result = await authService.registerUser(req.body);
        
        // Return consistent success response
        res.status(201).json({
            success: true,
            data: result
        });
    } catch (error) {
        // Return consistent error response based on service failures
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Login a user
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // Pass extracted data to the Service layer
        const result = await authService.loginUser(email, password);
        
        // Return consistent success response
        res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        // Return consistent error response (e.g. invalid credentials)
        res.status(401).json({
            success: false,
            message: error.message
        });
    }
};

/**
 * @desc    Get logged in user profile
 * @route   GET /api/auth/profile
 * @access  Private
 */
const getProfile = async (req, res) => {
    try {
        // In Step 6, our JWT middleware will attach the authenticated user object to req.user.
        // The controller simply responds with this data. No database lookup needed here.
        res.status(200).json({
            success: true,
            data: req.user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    getProfile
};
