import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  accountId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Account',
    required: [true, 'Account ID is required'],
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  categories: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
  ],
  type: {
    type: String,
    required: [true, 'Transaction type is required'],
    enum: ['debit', 'credit'],
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
  },
  currency: {
    type: String,
    default: 'TND',
    enum: ['TND', 'USD', 'EUR', 'GBP'],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  merchant: {
    type: String,
    default: null,
  },
  reference: {
    type: String,
    unique: false,
    default: () => `TXN-${Date.now()}`,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  postDate: {
    type: Date,
    default: null,
  },
  balance: {
    type: Number,
    default: null,
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'completed',
  },
  notes: {
    type: String,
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

// Indexes for faster queries
transactionSchema.index({ userId: 1, date: -1 });
transactionSchema.index({ accountId: 1 });
transactionSchema.index({ date: -1 });

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
