const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { 
  validateApplicationSubmission,
  handleValidationErrors 
} = require('../middleware/validation');
const { 
  authenticateToken, 
  requireVerification,
  authorizeRole 
} = require('../middleware/auth');

// TODO: Implement application routes
// - POST /:taskId - Apply for task (movers only)
// - GET /:taskId - Get task applications (clients only)
// - PUT /:id/accept - Accept application (clients only)
// - PUT /:id/reject - Reject application (clients only)
// - GET /mover/applications - Get mover applications
// - PUT /:id/cancel - Cancel application (movers only)

// TODO: Apply for task route
router.post('/:taskId', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize mover role only
  // TODO: Apply validation middleware
  // - Validate application submission data
  // - Handle validation errors
  // TODO: Call apply for task controller
  // - Create new application
  // - Notify client
);

// TODO: Get task applications route
router.get('/:taskId', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize client role only
  // TODO: Call get task applications controller
  // - Find applications for task
  // - Include mover information
);

// TODO: Accept application route
router.put('/:id/accept', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize client role only
  // TODO: Call accept application controller
  // - Accept application
  // - Reject other applications
  // - Create chat room
  // - Notify mover
);

// TODO: Reject application route
router.put('/:id/reject', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize client role only
  // TODO: Call reject application controller
  // - Reject application
  // - Notify mover
);

// TODO: Get mover applications route
router.get('/mover/applications', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize mover role only
  // TODO: Call get mover applications controller
  // - Find mover applications
  // - Apply filters and pagination
);

// TODO: Cancel application route
router.put('/:id/cancel', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Verify user is verified
  // - Authorize mover role only
  // TODO: Call cancel application controller
  // - Cancel application
  // - Notify client
);

// TODO: Get application statistics route
router.get('/stats/overview', 
  // TODO: Apply authentication middleware
  // - Verify user is authenticated
  // - Authorize admin role only
  // TODO: Call get application statistics controller
  // - Get application statistics
  // - Include acceptance rates
  // - Include response times
);

module.exports = router;
