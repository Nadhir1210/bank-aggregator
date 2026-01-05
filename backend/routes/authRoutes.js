import express from 'express';
import { register, login, getMe, updateProfile } from '../controllers/authController.js';
import { validateAuth, handleValidationErrors } from '../middleware/validation.js';
import authGuard from '../middleware/authGuard.js';

const router = express.Router();

// Public routes
router.post('/register', validateAuth, handleValidationErrors, register);
router.post('/login', login);

// Protected routes
router.get('/me', authGuard, getMe);
router.patch('/profile', authGuard, updateProfile);

export default router;
