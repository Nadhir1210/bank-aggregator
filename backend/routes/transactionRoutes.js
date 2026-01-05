import express from 'express';
import {
  createTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
  getTransactionStats,
} from '../controllers/transactionController.js';
import { validateTransaction, handleValidationErrors } from '../middleware/validation.js';
import authGuard from '../middleware/authGuard.js';

const router = express.Router();

// All routes are protected
router.use(authGuard);

router.post('/', validateTransaction, handleValidationErrors, createTransaction);
router.get('/stats', getTransactionStats);
router.get('/', getTransactions);
router.get('/:id', getTransaction);
router.patch('/:id', updateTransaction);
router.delete('/:id', deleteTransaction);

export default router;
