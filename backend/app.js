const express = require('express');
const cors = require('cors');

// 1. Import all route modules
const authRoutes = require('./routes/authRoutes');
const studentProfileRoutes = require('./routes/studentProfileRoutes');
const readinessRoutes = require('./routes/readinessRoutes');
const skillGapRoutes = require('./routes/skillGapRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');

// Initialize Express App
const app = express();

// Global Middleware
app.use(cors());          // Enable Cross-Origin Resource Sharing
app.use(express.json());  // Parse incoming JSON payloads

// Base Health Check Route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Ignite API Running'
    });
});

app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Ignite API is running' });
});

// Import Error Middleware
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

// Mount Routes to specific base URL prefixes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentProfileRoutes);
app.use('/api/readiness', readinessRoutes);
app.use('/api/skill-gap', skillGapRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);

// Catch-all for undefined routes
app.use('*', notFound);

// Mount Global Error Handler at the very bottom
app.use(errorHandler);

module.exports = app;
