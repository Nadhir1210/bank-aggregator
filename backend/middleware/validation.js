import { body, validationResult } from 'express-validator';

export const validateAuth = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('First name is required'),
  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('Last name is required'),
];

export const validateTransaction = [
  body('accountId')
    .notEmpty()
    .withMessage('Account ID is required'),
  body('amount')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be greater than 0'),
  body('type')
    .isIn(['debit', 'credit'])
    .withMessage('Type must be debit or credit'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required'),
  body('reference')
    .optional()
    .trim(),
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be valid'),
];

export const validateAccount = [
  body('accountName')
    .trim()
    .notEmpty()
    .withMessage('Account name is required'),
  body('accountType')
    .isIn(['checking', 'savings', 'credit', 'investment', 'cryptocurrency'])
    .withMessage('Invalid account type'),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  next();
};
