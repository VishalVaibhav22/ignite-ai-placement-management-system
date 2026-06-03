const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    // 1. Check if the authorization header exists and starts with 'Bearer'
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // 2. Extract token from header string "Bearer <token>"
            token = req.headers.authorization.split(' ')[1];

            // 3. Verify the token
            // This will throw an error if the token is invalid or expired
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Attach the decoded payload to req.user
            req.user = {
                id: decoded.id,
                role: decoded.role
            };

            // 5. Hand over control to the next middleware or controller
            next();
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized, token failed'
            });
        }
    }

    // If no token was found at all
    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized, no token'
        });
    }
};

module.exports = { protect };
