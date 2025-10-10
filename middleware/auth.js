const jwt = require('jsonwebtoken');
const User = require('../models/User');

// TODO: Implement JWT authentication middleware
// - Add function to verify JWT token
// - Add function to check if user is authenticated
// - Add function to check user role authorization
// - Add function to check if user is verified
// - Add function to handle token refresh
// - Add function to generate access token
// - Add function to generate refresh token

// TODO: Create authentication middleware
const authenticateToken = async (req, res, next) => {
  // TODO: Extract token from request
  // - Get token from Authorization header
  // - Handle Bearer token format
  // - Handle HTTP-only cookies
  // - Handle token from request body (for specific routes)

  // TODO: Verify token
  // - Verify JWT token with secret
  // - Check token expiration
  // - Handle invalid token errors
  // - Handle expired token errors

  // TODO: Get user from token
  // - Extract user ID from token payload
  // - Find user in database
  // - Check if user exists and is active
  // - Attach user to request object

  // TODO: Handle errors
  // - Return 401 for invalid token
  // - Return 401 for expired token
  // - Return 401 for user not found
  // - Return 403 for inactive user
};

// TODO: Create role-based authorization middleware
const authorizeRole = (roles) => {
  // TODO: Check user role
  // - Verify user has required role
  // - Handle multiple roles (array)
  // - Return 403 for unauthorized role
  // - Call next() for authorized users
};

// TODO: Create verification check middleware
const requireVerification = (req, res, next) => {
  // TODO: Check user verification status
  // - Verify user is authenticated
  // - Check if user email is verified
  // - Return 403 for unverified users
  // - Call next() for verified users
};

// TODO: Create admin-only middleware
const requireAdmin = (req, res, next) => {
  // TODO: Check admin role
  // - Verify user is authenticated
  // - Check if user role is admin
  // - Return 403 for non-admin users
  // - Call next() for admin users
};

module.exports = {
  authenticateToken,
  authorizeRole,
  requireVerification,
  requireAdmin
};
