import express from 'express';
import {
  connectBank,
  getBankConnections,
  getBankConnection,
  disconnectBank,
  syncBankData,
} from '../controllers/bankController.js';
import authGuard from '../middleware/authGuard.js';

const router = express.Router();

// All routes are protected
router.use(authGuard);

router.post('/connect', connectBank);
router.get('/', getBankConnections);
router.get('/:id', getBankConnection);
router.delete('/:id', disconnectBank);
router.post('/:id/sync', syncBankData);

export default router;
