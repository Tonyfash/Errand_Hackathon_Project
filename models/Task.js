const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// TODO: Define Task model with all required fields
// - Add id (Primary Key, UUID)
// - Add clientId (Foreign Key to User)
// - Add title (String, NotNull)
// - Add description (Text, NotNull)
// - Add pickupLocation (String, NotNull)
// - Add deliveryLocation (String, NotNull)
// - Add pickupAddress (Text, NotNull)
// - Add deliveryAddress (Text, NotNull)
// - Add pickupCoordinates (JSON with lat/lng)
// - Add deliveryCoordinates (JSON with lat/lng)
// - Add price (Decimal, NotNull)
// - Add status (Enum: 'pending', 'assigned', 'in_progress', 'completed', 'cancelled')
// - Add assignedMoverId (Foreign Key to User, nullable)
// - Add startOTP (String, 6 digits)
// - Add deliveryOTP (String, 6 digits)
// - Add startOTPExpires (DateTime)
// - Add deliveryOTPExpires (DateTime)
// - Add itemDescription (Text)
// - Add specialInstructions (Text)
// - Add estimatedDistance (Decimal, in km)
// - Add actualDistance (Decimal, nullable)
// - Add estimatedTime (Integer, in minutes)
// - Add actualTime (Integer, nullable)
// - Add createdAt and updatedAt timestamps

const Task = sequelize.define('Task', {
  // TODO: Implement Task model fields
});

// TODO: Add model hooks
// - Add beforeCreate hook to generate OTPs
// - Add beforeCreate hook to set OTP expiration times

// TODO: Add instance methods
// - Add method to assign mover
// - Add method to update status
// - Add method to verify start OTP
// - Add method to verify delivery OTP
// - Add method to calculate completion time

// TODO: Add class methods
// - Add method to find tasks by status
// - Add method to find nearby tasks
// - Add method to find tasks by client
// - Add method to find tasks by mover

module.exports = Task;
