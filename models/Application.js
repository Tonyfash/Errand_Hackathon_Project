const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// TODO: Define Application model with all required fields
// - Add id (Primary Key, UUID)
// - Add taskId (Foreign Key to Task)
// - Add moverId (Foreign Key to User)
// - Add status (Enum: 'pending', 'accepted', 'rejected', 'cancelled')
// - Add proposedPrice (Decimal, nullable)
// - Add message (Text, nullable)
// - Add appliedAt (DateTime, default now)
// - Add respondedAt (DateTime, nullable)
// - Add createdAt and updatedAt timestamps

const Application = sequelize.define('Application', {
  // TODO: Implement Application model fields
});

// TODO: Add model hooks
// - Add beforeCreate hook to set appliedAt timestamp
// - Add beforeUpdate hook to set respondedAt timestamp

// TODO: Add instance methods
// - Add method to accept application
// - Add method to reject application
// - Add method to cancel application

// TODO: Add class methods
// - Add method to find applications by task
// - Add method to find applications by mover
// - Add method to find pending applications
// - Add method to check if mover already applied

module.exports = Application;
