import mongoose from 'mongoose';

const bankConnectionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  bankName: {
    type: String,
    required: [true, 'Bank name is required'],
    enum: ['BNA', 'ATB', 'BIAT', 'Amen Bank', 'UIB', 'Sandbox Bank'],
  },
  accessToken: {
    type: String,
    required: [true, 'Access token is required'],
    select: false,
  },
  refreshToken: {
    type: String,
    default: null,
    select: false,
  },
  institutionId: {
    type: String,
    required: true,
  },
  isConnected: {
    type: Boolean,
    default: true,
  },
  lastSyncedAt: {
    type: Date,
    default: null,
  },
  expiresAt: {
    type: Date,
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for faster queries
bankConnectionSchema.index({ userId: 1 });

const BankConnection = mongoose.model('BankConnection', bankConnectionSchema);

export default BankConnection;
