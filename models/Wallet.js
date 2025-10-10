const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// TODO: Define Wallet model with all required fields
// - Add id (Primary Key, UUID)
// - Add userId (Foreign Key to User)
// - Add balance (Decimal, default 0)
// - Add isActive (Boolean, default true)
// - Add paystackCustomerId (String, nullable)
// - Add paystackSubAccountId (String, nullable)
// - Add lastTransactionAt (DateTime, nullable)
// - Add createdAt and updatedAt timestamps

const Wallet = sequelize.define('Wallet', {
  // TODO: Implement Wallet model fields
});

// TODO: Add model hooks
// - Add beforeCreate hook to create paystack customer
// - Add afterUpdate hook to update lastTransactionAt

// TODO: Add instance methods
// - Add method to credit wallet
// - Add method to debit wallet
// - Add method to check sufficient balance
// - Add method to freeze wallet
// - Add method to unfreeze wallet

// TODO: Add class methods
// - Add method to find wallet by user
// - Add method to calculate total wallet balance
// - Add method to find wallets with balance

module.exports = Wallet;
