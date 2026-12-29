import { Router } from 'express';
import { body } from 'express-validator';
import { getMe, login } from '../controllers/adminController.js';
import { requireAdmin } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/validate.js';

const router = Router();

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required.').normalizeEmail(),
    body('password').isString().notEmpty().withMessage('Password is required.'),
    handleValidationErrors,
  ],
  login,
);

router.get('/me', requireAdmin, getMe);

export default router;
