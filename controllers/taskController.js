const Task = require('../models/Task');
const Application = require('../models/Application');
const User = require('../models/User');
const { Op } = require('sequelize');

// TODO: Implement create task
const createTask = async (req, res) => {
  // TODO: Extract task data from request
  // - Get title, description, pickup/delivery locations and addresses
  // - Get coordinates, price, item description, special instructions
  // - Get client ID from authenticated user

  // TODO: Validate task data
  // - Check all required fields are present
  // - Validate coordinates are within valid range
  // - Validate price is positive number
  // - Check pickup and delivery locations are different

  // TODO: Generate OTPs for task
  // - Generate 6-digit start OTP
  // - Generate 6-digit delivery OTP
  // - Set OTP expiration times (24 hours)

  // TODO: Calculate estimated metrics
  // - Use Google Maps API to calculate distance
  // - Estimate delivery time based on distance
  // - Handle API errors gracefully

  // TODO: Create task in database
  // - Create new task with all details
  // - Set status to 'pending'
  // - Save task to database

  // TODO: Broadcast task to nearby movers
  // - Use Socket.io to emit new task event
  // - Filter movers by location and availability
  // - Include task details in broadcast

  // TODO: Return success response
  // - Return 201 with task details
  // - Include generated OTPs for client
  // - Exclude sensitive information
};

// TODO: Implement get available tasks
const getAvailableTasks = async (req, res) => {
  // TODO: Get mover location from request
  // - Extract latitude and longitude from query params
  // - Get radius from query params (default 10km)

  // TODO: Find nearby tasks
  // - Query tasks with 'pending' status
  // - Filter by location radius using coordinates
  // - Include client information
  // - Order by distance and creation time

  // TODO: Filter out applied tasks
  // - Check if mover has already applied to tasks
  // - Exclude tasks with existing applications
  // - Limit to 20 tasks per request

  // TODO: Format task data
  // - Calculate distance to each task
  // - Format pickup and delivery addresses
  // - Include client rating and verification status
  // - Exclude sensitive client information

  // TODO: Return success response
  // - Return 200 with available tasks
  // - Include pagination metadata
};

// TODO: Implement get task details
const getTaskDetails = async (req, res) => {
  // TODO: Extract task ID from request
  // - Get task ID from request params
  // - Validate UUID format

  // TODO: Find task in database
  // - Find task by ID
  // - Include client and mover information
  // - Include applications if any
  // - Return 404 if task not found

  // TODO: Check access permissions
  // - Verify user can access this task
  // - Allow access for client, assigned mover, or admin
  // - Return 403 if access denied

  // TODO: Format task data
  // - Include all task details
  // - Include client information (limited)
  // - Include mover information if assigned
  // - Include application details if applicable

  // TODO: Return success response
  // - Return 200 with task details
};

// TODO: Implement update task status
const updateTaskStatus = async (req, res) => {
  // TODO: Extract task ID and status from request
  // - Get task ID from request params
  // - Get new status from request body
  // - Validate status transition

  // TODO: Find task in database
  // - Find task by ID
  // - Include related data (client, mover, applications)
  // - Return 404 if task not found

  // TODO: Validate status update
  // - Check if user can update task status
  // - Validate status transition is allowed
  // - Check business rules for status changes

  // TODO: Handle specific status updates
  // - Handle 'assigned' status (assign mover, cancel other applications)
  // - Handle 'in_progress' status (verify start OTP)
  // - Handle 'completed' status (verify delivery OTP, process payment)
  // - Handle 'cancelled' status (refund payment, notify users)

  // TODO: Update task in database
  // - Update task status and related fields
  // - Update application statuses if needed
  // - Save changes to database

  // TODO: Emit real-time updates
  // - Use Socket.io to notify relevant users
  // - Include updated task information
  // - Handle different event types based on status

  // TODO: Return success response
  // - Return 200 with updated task details
};

// TODO: Implement verify OTP
const verifyOTP = async (req, res) => {
  // TODO: Extract OTP data from request
  // - Get task ID from request params
  // - Get OTP and type (start/delivery) from request body
  // - Get user ID from authenticated user

  // TODO: Find task in database
  // - Find task by ID
  // - Include client and mover information
  // - Return 404 if task not found

  // TODO: Validate OTP verification
  // - Check if user can verify OTP (client only)
  // - Check if task is in correct status for OTP type
  // - Check if OTP matches and is not expired
  // - Return 400 if OTP is invalid

  // TODO: Update task based on OTP type
  // - For start OTP: update status to 'in_progress', record start time
  // - For delivery OTP: update status to 'completed', record completion time
  // - Clear OTP and expiration time
  // - Save changes to database

  // TODO: Emit real-time updates
  // - Use Socket.io to notify mover of OTP verification
  // - Include task status update
  // - Handle different event types

  // TODO: Return success response
  // - Return 200 with verification success message
};

// TODO: Implement get user tasks
const getUserTasks = async (req, res) => {
  // TODO: Get user ID and role from request
  // - Get user ID from authenticated user
  // - Get user role for filtering

  // TODO: Set up query parameters
  // - Get status filter from query params
  // - Get pagination parameters (page, limit)
  // - Set default values for pagination

  // TODO: Build query based on user role
  // - For clients: find tasks where clientId matches
  // - For movers: find tasks where moverId matches
  // - Apply status filter if provided
  // - Include related data (client, mover, applications)

  // TODO: Execute query with pagination
  // - Use Sequelize pagination
  // - Order by creation time (newest first)
  // - Include total count for pagination

  // TODO: Format response data
  // - Format task data for response
  // - Include pagination metadata
  // - Exclude sensitive information

  // TODO: Return success response
  // - Return 200 with user tasks
  // - Include pagination information
};

module.exports = {
  createTask,
  getAvailableTasks,
  getTaskDetails,
  updateTaskStatus,
  verifyOTP,
  getUserTasks
};
