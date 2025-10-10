require('dotenv').config();

const express = require('express');
const http = require('http');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { initializeSocket } = require('./services/socketService');
const routes = require('./routes');
const { sequelize } = require('./models');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 1234;

// TODO: Set up middleware
// - Add security middleware (helmet, cors)
// - Add rate limiting middleware
// - Add body parsing middleware
// - Add request logging middleware
// - Add error handling middleware

// TODO: Initialize Socket.io
// - Initialize Socket.io server
// - Set up authentication middleware
// - Handle socket connections
// - Set up event handlers

// TODO: Set up database connection
// - Test database connection
// - Sync database models
// - Handle connection errors
// - Set up connection retry logic

// TODO: Mount API routes
// - Mount all API routes
// - Add API versioning
// - Add route documentation

// TODO: Add error handling middleware
// - Add global error handler
// - Add 404 handler
// - Add validation error handler
// - Add database error handler

// TODO: Start server
server.listen(PORT, async () => {
  // TODO: Log server startup
  // - Log server port
  // - Log environment
  // - Log database connection status
  // - Log Socket.io initialization status
});