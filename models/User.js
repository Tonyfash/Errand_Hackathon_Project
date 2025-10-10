const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// TODO: Define User model with all required fields
// - Add id (Primary Key, UUID)
// - Add email (Unique, NotNull)
// - Add password (NotNull, hashed)
// - Add firstName (NotNull)
// - Add lastName (NotNull)
// - Add phone (NotNull, Unique)
// - Add role (Enum: 'client', 'mover', 'admin')
// - Add isVerified (Boolean, default false)
// - Add verificationCode (String, for OTP)
// - Add verificationCodeExpires (DateTime)
// - Add profilePicture (String, URL)
// - Add rating (Decimal, default 0)
// - Add totalJobs (Integer, default 0)
// - Add isActive (Boolean, default true)
// - Add createdAt and updatedAt timestamps

const User = sequelize.define('User', {
  // TODO: Implement User model fields
});

// TODO: Add model hooks
// - Add beforeCreate hook to hash password
// - Add beforeUpdate hook to hash password if changed
// - Add beforeCreate hook to generate verification code

// TODO: Add instance methods
// - Add method to verify user
// - Add method to update rating
// - Add method to increment job count

// TODO: Add class methods
// - Add method to find user by email
// - Add method to find verified users
// - Add method to find users by role

module.exports = User;
