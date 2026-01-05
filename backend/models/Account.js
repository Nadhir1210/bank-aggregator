import mongoose from 'mongoose';

const accountSchema = new mongoose.Schema({
  bankConnectionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'BankConnection',
    required: [true, 'Bank connection ID is required'],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  accountName: {
    type: String,
    required: [true, 'Account name is required'],
  },
  accountNumber: {
    type: String,
    required: [true, 'Account number is required'],
    unique: true,
  },
  accountType: {
    type: String,
    required: [true, 'Account type is required'],
    enum: ['checking', 'savings', 'credit', 'investment', 'cryptocurrency'],
  },
  currency: {
    type: String,
    default: 'TND',
    enum: ['TND', 'USD', 'EUR', 'GBP'],
  },
  balance: {
    type: Number,
    default: 0,
  },
  availableBalance: {
    type: Number,
    default: 0,
  },
  IBAN: {
    type: String,
    default: null,
  },
  BIC: {
    type: String,
    default: null,
  },
  isActive: {
    type: Boolean,
    default: true,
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

// Indexes for faster queries
accountSchema.index({ userId: 1 });
accountSchema.index({ bankConnectionId: 1 });

const Account = mongoose.model('Account', accountSchema);

export default Account;
