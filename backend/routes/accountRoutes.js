import express from 'express';
import {
  createAccount,
  getAccounts,
  getAccount,
  updateAccount,
  deleteAccount,
} from '../controllers/accountController.js';
import { validateAccount, handleValidationErrors } from '../middleware/validation.js';
import authGuard from '../middleware/authGuard.js';

const router = express.Router();

// All routes are protected
router.use(authGuard);

router.post('/', validateAccount, handleValidationErrors, createAccount);
router.get('/', getAccounts);
router.get('/:id', getAccount);
router.put('/:id', updateAccount);
router.delete('/:id', deleteAccount);

export default router;
