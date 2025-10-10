const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// TODO: Define Payment model with all required fields
// - Add id (Primary Key, UUID)
// - Add taskId (Foreign Key to Task)
// - Add clientId (Foreign Key to User)
// - Add moverId (Foreign Key to User)
// - Add amount (Decimal, NotNull)
// - Add type (Enum: 'wallet_funding', 'task_payment', 'withdrawal', 'refund')
// - Add status (Enum: 'pending', 'completed', 'failed', 'refunded')
// - Add paystackReference (String, nullable)
// - Add paystackTransactionId (String, nullable)
// - Add paymentMethod (String, nullable)
// - Add description (Text, nullable)
// - Add processedAt (DateTime, nullable)
// - Add createdAt and updatedAt timestamps

const Payment = sequelize.define('Payment', {
  // TODO: Implement Payment model fields
});

// TODO: Add model hooks
// - Add beforeCreate hook to generate paystack reference
// - Add afterUpdate hook to update wallet balance

// TODO: Add instance methods
// - Add method to process payment
// - Add method to mark as completed
// - Add method to mark as failed
// - Add method to refund payment

// TODO: Add class methods
// - Add method to find payments by user
// - Add method to find payments by task
// - Add method to find pending payments
// - Add method to calculate total earnings

module.exports = Payment;
