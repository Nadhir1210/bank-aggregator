import BankConnection from '../models/BankConnection.js';
import Account from '../models/Account.js';

// Connect to bank (sandbox)
export const connectBank = async (req, res, next) => {
  try {
    const { bankName, institutionId, accessToken, refreshToken } = req.body;

    if (!bankName || !institutionId || !accessToken) {
      return res.status(400).json({
        success: false,
        message: 'Bank name, institution ID, and access token are required',
      });
    }

    const bankConnection = new BankConnection({
      userId: req.userId,
      bankName,
      institutionId,
      accessToken,
      refreshToken: refreshToken || null,
      expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
    });

    await bankConnection.save();

    res.status(201).json({
      success: true,
      message: 'Bank connected successfully',
      bankConnection: {
        id: bankConnection._id,
        bankName: bankConnection.bankName,
        isConnected: bankConnection.isConnected,
        createdAt: bankConnection.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get all connected banks
export const getBankConnections = async (req, res, next) => {
  try {
    const bankConnections = await BankConnection.find({ userId: req.userId })
      .select('-accessToken -refreshToken');

    res.status(200).json({
      success: true,
      count: bankConnections.length,
      bankConnections,
    });
  } catch (error) {
    next(error);
  }
};

// Get single bank connection
export const getBankConnection = async (req, res, next) => {
  try {
    const bankConnection = await BankConnection.findOne({
      _id: req.params.id,
      userId: req.userId,
    }).select('-accessToken -refreshToken');

    if (!bankConnection) {
      return res.status(404).json({
        success: false,
        message: 'Bank connection not found',
      });
    }

    res.status(200).json({
      success: true,
      bankConnection,
    });
  } catch (error) {
    next(error);
  }
};

// Disconnect bank
export const disconnectBank = async (req, res, next) => {
  try {
    const bankConnection = await BankConnection.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!bankConnection) {
      return res.status(404).json({
        success: false,
        message: 'Bank connection not found',
      });
    }

    // Delete associated accounts
    await Account.deleteMany({ bankConnectionId: bankConnection._id });

    // Delete bank connection
    await BankConnection.findByIdAndDelete(bankConnection._id);

    res.status(200).json({
      success: true,
      message: 'Bank disconnected successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Sync bank data (simulate API call)
export const syncBankData = async (req, res, next) => {
  try {
    const bankConnection = await BankConnection.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!bankConnection) {
      return res.status(404).json({
        success: false,
        message: 'Bank connection not found',
      });
    }

    // Update last synced time
    bankConnection.lastSyncedAt = new Date();
    await bankConnection.save();

    res.status(200).json({
      success: true,
      message: 'Bank data synced successfully',
      bankConnection,
    });
  } catch (error) {
    next(error);
  }
};
