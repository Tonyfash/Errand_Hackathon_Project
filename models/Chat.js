const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

// TODO: Define Chat model with all required fields
// - Add id (Primary Key, UUID)
// - Add taskId (Foreign Key to Task)
// - Add senderId (Foreign Key to User)
// - Add receiverId (Foreign Key to User)
// - Add message (Text, NotNull)
// - Add messageType (Enum: 'text', 'image', 'location', 'system')
// - Add isRead (Boolean, default false)
// - Add readAt (DateTime, nullable)
// - Add createdAt and updatedAt timestamps

const Chat = sequelize.define('Chat', {
  // TODO: Implement Chat model fields
});

// TODO: Add model hooks
// - Add beforeCreate hook to validate chat participants
// - Add afterCreate hook to emit real-time message

// TODO: Add instance methods
// - Add method to mark as read
// - Add method to format message for display

// TODO: Add class methods
// - Add method to find chat history by task
// - Add method to find unread messages
// - Add method to find messages by user
// - Add method to delete chat history

module.exports = Chat;
