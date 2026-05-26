// Import express package
const express = require('express');

// Import morgan package for logging API requests
const morgan = require('morgan');

// Create express app
const app = express();

// Import hotel routes
const hotelRouter = require('./routers/hotelRoutes');

// Import user routes
const userRouter = require('./routers/userRoutes');

// Middleware to read JSON data from request body
app.use(express.json());
app.use(express.static('./public'));

// Custom logger middleware
const logger = (req, res, next) => {
    // Print request method and URL in console
    console.log(`${req.method} ${req.url}`);

    // Move to next middleware
    next();
};

// Custom middleware to add request time
const requestTime = (req, res, next) => {
    // Store current request time inside req object
    req.requestTime = new Date().toISOString();

    // Move to next middleware
    next();
};

// Use custom logger middleware
app.use(logger);

// Use request time middleware
app.use(requestTime);

// Use morgan middleware for detailed request logs
app.use(morgan("dev"));

// Mount hotel router for hotel APIs
app.use('/api/v1/hotels', hotelRouter);

// Mount user router for user APIs
app.use('/api/v1/users', userRouter);


// Export app to use in server.js
module.exports = app;