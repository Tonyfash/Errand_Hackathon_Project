const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// TODO: Define KYC model with all required fields
// - Add id (Primary Key, UUID)
// - Add userId (Foreign Key to User)
// - Add bvn (String, nullable)
// - Add nin (String, nullable)
// - Add nepaBillUrl (String, nullable)
// - Add passportPhotoUrl (String, nullable)
// - Add status (Enum: 'pending', 'approved', 'rejected')
// - Add rejectionReason (Text, nullable)
// - Add reviewedBy (Foreign Key to User, nullable)
// - Add reviewedAt (DateTime, nullable)
// - Add submittedAt (DateTime, default now)
// - Add createdAt and updatedAt timestamps

const KYC = sequelize.define('KYC', {
  // TODO: Implement KYC model fields
});

// TODO: Add model hooks
// - Add beforeCreate hook to set submittedAt timestamp
// - Add afterUpdate hook to update user verification status

// TODO: Add instance methods
// - Add method to approve KYC
// - Add method to reject KYC
// - Add method to resubmit KYC

// TODO: Add class methods
// - Add method to find pending KYCs
// - Add method to find KYC by user
// - Add method to find approved KYCs
// - Add method to find rejected KYCs

module.exports = KYC;
