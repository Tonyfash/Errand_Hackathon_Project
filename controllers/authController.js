const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const emailService = require('../services/emailService');

// TODO: Implement user registration
const register = async (req, res) => {
  // TODO: Extract user data from request body
  // - Get email, password, firstName, lastName, phone, role
  // - Validate required fields

  // TODO: Check if user already exists
  // - Find user by email
  // - Return 400 if user exists
  // - Check if phone number is already registered

  // TODO: Hash password
  // - Use bcrypt to hash password
  // - Set salt rounds to 12

  // TODO: Generate verification code
  // - Generate 6-digit OTP
  // - Set expiration time (15 minutes)
  // - Store verification code in user record

  // TODO: Create user in database
  // - Create new user with hashed password
  // - Set isVerified to false
  // - Set default values for rating and totalJobs

  // TODO: Send verification email
  // - Use email service to send OTP
  // - Include user's name in email
  // - Handle email sending errors

  // TODO: Return success response
  // - Return 201 with success message
  // - Exclude sensitive data from response
  // - Include user ID for reference
};

// TODO: Implement email verification
const verifyEmail = async (req, res) => {
  // TODO: Extract verification code from request
  // - Get verification code from request body
  // - Get user ID from request params or body

  // TODO: Find user by ID
  // - Find user in database
  // - Return 404 if user not found

  // TODO: Validate verification code
  // - Check if verification code matches
  // - Check if verification code is not expired
  // - Return 400 if code is invalid or expired

  // TODO: Update user verification status
  // - Set isVerified to true
  // - Clear verification code and expiration
  // - Save user to database

  // TODO: Send welcome email
  // - Use email service to send welcome email
  // - Include user's name and role
  // - Handle email sending errors

  // TODO: Generate JWT tokens
  // - Generate access token
  // - Generate refresh token
  // - Set HTTP-only cookies

  // TODO: Return success response
  // - Return 200 with success message
  // - Include user data (excluding sensitive info)
};

// TODO: Implement user login
const login = async (req, res) => {
  // TODO: Extract login credentials
  // - Get email and password from request body
  // - Validate required fields

  // TODO: Find user by email
  // - Find user in database
  // - Include user's wallet information
  // - Return 401 if user not found

  // TODO: Verify password
  // - Use bcrypt to compare passwords
  // - Return 401 if password is incorrect

  // TODO: Check user status
  // - Check if user is verified
  // - Check if user is active
  // - Return 403 if user is inactive or unverified

  // TODO: Generate JWT tokens
  // - Generate access token with user data
  // - Generate refresh token
  // - Set HTTP-only cookies

  // TODO: Update last login
  // - Update lastLoginAt timestamp
  // - Save user to database

  // TODO: Return success response
  // - Return 200 with success message
  // - Include user data (excluding sensitive info)
};

// TODO: Implement user logout
const logout = async (req, res) => {
  // TODO: Clear HTTP-only cookies
  // - Clear access token cookie
  // - Clear refresh token cookie
  // - Set cookies to expire immediately

  // TODO: Invalidate refresh token (optional)
  // - Add refresh token to blacklist
  // - Store in Redis or database

  // TODO: Return success response
  // - Return 200 with success message
};

// TODO: Implement token refresh
const refreshToken = async (req, res) => {
  // TODO: Get refresh token from cookie
  // - Extract refresh token from HTTP-only cookie
  // - Return 401 if no refresh token

  // TODO: Verify refresh token
  // - Verify JWT refresh token
  // - Check if token is not expired
  // - Return 401 if token is invalid

  // TODO: Find user from token
  // - Extract user ID from token payload
  // - Find user in database
  // - Return 401 if user not found

  // TODO: Generate new tokens
  // - Generate new access token
  // - Generate new refresh token
  // - Set new HTTP-only cookies

  // TODO: Return success response
  // - Return 200 with new tokens
};

// TODO: Implement forgot password
const forgotPassword = async (req, res) => {
  // TODO: Extract email from request
  // - Get email from request body
  // - Validate email format

  // TODO: Find user by email
  // - Find user in database
  // - Return 404 if user not found (for security)

  // TODO: Generate reset code
  // - Generate 6-digit reset code
  // - Set expiration time (15 minutes)
  // - Store reset code in user record

  // TODO: Send reset email
  // - Use email service to send reset code
  // - Include user's name in email
  // - Handle email sending errors

  // TODO: Return success response
  // - Return 200 with success message
  // - Don't reveal if email exists or not
};

// TODO: Implement reset password
const resetPassword = async (req, res) => {
  // TODO: Extract reset data from request
  // - Get email, reset code, and new password
  // - Validate required fields

  // TODO: Find user by email
  // - Find user in database
  // - Return 404 if user not found

  // TODO: Validate reset code
  // - Check if reset code matches
  // - Check if reset code is not expired
  // - Return 400 if code is invalid or expired

  // TODO: Hash new password
  // - Use bcrypt to hash new password
  // - Set salt rounds to 12

  // TODO: Update user password
  // - Update password in database
  // - Clear reset code and expiration
  // - Save user to database

  // TODO: Return success response
  // - Return 200 with success message
};

module.exports = {
  register,
  verifyEmail,
  login,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword
};
