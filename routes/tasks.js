const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { 
  validateTaskCreation,
  handleValidationErrors 
} = require('../middleware/validation');
const { 
  authenticateToken, 
  requireVerification,
  authorizeRole 
} = require('../middleware/auth');

// TODO: Implement task routes
// - POST / - Create new task (clients only)
// - GET /available - Get available tasks (movers only)
// - GET /:id - Get task details
// - PUT /:id/status - Update task status
// - POST /:id/verify-otp - Verify start/delivery OTP
// - GET /user/tasks - Get user's tasks

// TODO: Create task route
router.post('/', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize client role only
  // TODO: Apply validation middleware
  // - Validate task creation data
  // - Handle validation errors
  // TODO: Call create task controller
  // - Create new task
  // - Broadcast to nearby movers
);

// TODO: Get available tasks route
router.get('/available', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize mover role only
  // TODO: Call get available tasks controller
  // - Find nearby pending tasks
  // - Filter out applied tasks
);

// TODO: Get task details route
router.get('/:id', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // TODO: Call get task details controller
  // - Find task by ID
  // - Check access permissions
);

// TODO: Update task status route
router.put('/:id/status', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // TODO: Call update task status controller
  // - Update task status
  // - Handle status transitions
  // - Emit real-time updates
);

// TODO: Verify OTP route
router.post('/:id/verify-otp', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize client role only
  // TODO: Call verify OTP controller
  // - Verify start or delivery OTP
  // - Update task status
  // - Emit real-time updates
);

// TODO: Get user tasks route
router.get('/user/tasks', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // TODO: Call get user tasks controller
  // - Find tasks by user role
  // - Apply filters and pagination
);

// TODO: Cancel task route
router.put('/:id/cancel', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // TODO: Call cancel task controller
  // - Cancel task if eligible
  // - Process refunds
  // - Notify relevant users
);

// TODO: Get task statistics route
router.get('/stats/overview', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Authorize admin role only
  // TODO: Call get task statistics controller
  // - Get task statistics
  // - Include completion rates
  // - Include revenue data
);

module.exports = router;
