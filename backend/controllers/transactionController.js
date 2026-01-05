import Transaction from '../models/Transaction.js';

// Create transaction
export const createTransaction = async (req, res, next) => {
  try {
    const { accountId, type, amount, currency, description, merchant, reference, date } = req.body;

    if (!accountId || !type || !amount || !description) {
      return res.status(400).json({
        success: false,
        message: 'Required fields: accountId, type, amount, description',
      });
    }

    const transaction = new Transaction({
      userId: req.userId,
      accountId,
      type,
      amount,
      currency: currency || 'TND',
      description,
      merchant: merchant || null,
      reference: reference || `TXN-${Date.now()}`,
      date: date ? new Date(date) : new Date(),
      status: 'completed',
    });

    await transaction.save();
    await transaction.populate('categories');

    res.status(201).json({
      success: true,
      message: 'Transaction created successfully',
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Get all transactions
export const getTransactions = async (req, res, next) => {
  try {
    const { accountId, type, startDate, endDate, page = 1, limit = 20 } = req.query;

    const filter = { userId: req.userId };

    if (accountId) filter.accountId = accountId;
    if (type) filter.type = type;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;

    const transactions = await Transaction.find(filter)
      .populate('categories', 'name color')
      .sort({ date: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Transaction.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: transactions.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      transactions,
    });
  } catch (error) {
    next(error);
  }
};

// Get single transaction
export const getTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.userId,
    }).populate('categories');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    res.status(200).json({
      success: true,
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Update transaction
export const updateTransaction = async (req, res, next) => {
  try {
    const { categories, notes, description } = req.body;

    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        ...(categories && { categories }),
        ...(notes && { notes }),
        ...(description && { description }),
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    ).populate('categories');

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction updated successfully',
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

// Delete transaction
export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: 'Transaction not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Transaction deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Get transaction statistics
export const getTransactionStats = async (req, res, next) => {
  try {
    const { accountId, startDate, endDate } = req.query;

    const filter = { userId: req.userId };

    if (accountId) filter.accountId = accountId;
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const stats = await Transaction.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$type',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
    ]);

    const byCategory = await Transaction.aggregate([
      { $match: filter },
      { $unwind: '$categories' },
      {
        $group: {
          _id: '$categories',
          total: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'categories',
          localField: '_id',
          foreignField: '_id',
          as: 'categoryInfo',
        },
      },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        byType: stats,
        byCategory,
      },
    });
  } catch (error) {
    next(error);
  }
};
