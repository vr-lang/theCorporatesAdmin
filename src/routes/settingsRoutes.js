import { Router } from 'express';
import { body } from 'express-validator';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { requireAdmin } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/validate.js';

const router = Router();

router.get('/', getSettings);

router.put(
  '/',
  requireAdmin,
  [
    body('siteName').optional().isString(),
    body('tagline').optional().isString(),
    body('logo').optional({ nullable: true }).isObject(),
    body('footerText').optional().isString(),
    body('joinUsLink').optional().isString(),
    body('socials').optional().isObject(),
    body('contactPersons').optional().isArray(),
    handleValidationErrors,
  ],
  updateSettings,
);

export default router;
