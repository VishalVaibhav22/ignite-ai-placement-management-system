// Catch-all route handler for 404 Not Found
const notFound = (req, res, next) => {
    const error = new Error(`Route not found - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

// Global Error Handler
const errorHandler = (err, req, res, next) => {
    // If the status code is still 200, it means an exception was thrown. Default to 500.
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message || 'Internal Server Error';

    // Handle Mongoose Validation Errors
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map(val => val.message);
        message = errors.join(', ');
        statusCode = 400;
    }

    // Handle Mongoose Cast Errors (Invalid ObjectId)
    if (err.name === 'CastError') {
        message = 'Resource not found';
        statusCode = 404;
    }

    // Handle Mongoose Duplicate Key Errors
    if (err.code === 11000) {
        message = 'Duplicate field value entered';
        statusCode = 400;
    }

    // Catch specific error messages to set proper status codes
    if (message.includes('Forbidden')) {
        statusCode = 403;
    } else if (message.includes('Not authorized') || message.includes('Invalid')) {
        statusCode = 401;
    }

    res.status(statusCode).json({
        success: false,
        message: message,
    });
};

module.exports = { errorHandler, notFound };
