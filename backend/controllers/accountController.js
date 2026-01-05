import Account from '../models/Account.js';

// Create account
export const createAccount = async (req, res, next) => {
  try {
    const { bankConnectionId, accountName, accountNumber, accountType, currency, IBAN, BIC } = req.body;

    if (!bankConnectionId || !accountName || !accountNumber || !accountType) {
      return res.status(400).json({
        success: false,
        message: 'Required fields: bankConnectionId, accountName, accountNumber, accountType',
      });
    }

    const account = new Account({
      userId: req.userId,
      bankConnectionId,
      accountName,
      accountNumber,
      accountType,
      currency: currency || 'TND',
      IBAN: IBAN || null,
      BIC: BIC || null,
      balance: 0,
      availableBalance: 0,
    });

    await account.save();

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      account,
    });
  } catch (error) {
    next(error);
  }
};

// Get all accounts
export const getAccounts = async (req, res, next) => {
  try {
    const accounts = await Account.find({ userId: req.userId })
      .populate('bankConnectionId', 'bankName');

    res.status(200).json({
      success: true,
      count: accounts.length,
      accounts,
    });
  } catch (error) {
    next(error);
  }
};

// Get single account
export const getAccount = async (req, res, next) => {
  try {
    const account = await Account.findOne({
      _id: req.params.id,
      userId: req.userId,
    }).populate('bankConnectionId');

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found',
      });
    }

    res.status(200).json({
      success: true,
      account,
    });
  } catch (error) {
    next(error);
  }
};

// Update account
export const updateAccount = async (req, res, next) => {
  try {
    const { accountName, currency } = req.body;

    const account = await Account.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        ...(accountName && { accountName }),
        ...(currency && { currency }),
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    );

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Account updated successfully',
      account,
    });
  } catch (error) {
    next(error);
  }
};

// Delete account
export const deleteAccount = async (req, res, next) => {
  try {
    const account = await Account.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!account) {
      return res.status(404).json({
        success: false,
        message: 'Account not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Account deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
