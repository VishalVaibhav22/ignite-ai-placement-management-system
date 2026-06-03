/**
 * Middleware to authorize users based on their roles
 * @param  {...String} allowedRoles - Spread array of allowed roles
 * @returns {Function} Express middleware function
 */
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        // Ensure req.user exists (set by protect middleware)
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized, user not found'
            });
        }

        // Check if the user's role is inside the allowedRoles array
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `Forbidden: User role '${req.user.role}' is not authorized to access this route`
            });
        }

        // User is authorized, proceed to the controller
        next();
    };
};

module.exports = { authorizeRoles };
