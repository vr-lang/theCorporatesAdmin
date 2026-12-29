import { Router } from 'express';
import { body, param, query } from 'express-validator';
import {
  getSectionByKey,
  listSections,
  updateSectionByKey,
} from '../controllers/sectionController.js';
import { requireAdmin } from '../middleware/auth.js';
import { handleValidationErrors } from '../middleware/validate.js';

const router = Router();

router.get(
  '/',
  [
    query('page')
      .optional()
      .isIn(['home', 'about', 'gallery', 'faculty', 'contact'])
      .withMessage('Invalid page filter.'),
    handleValidationErrors,
  ],
  listSections,
);

router.get(
  '/:key',
  [
    param('key').isString().trim().notEmpty().withMessage('Section key is required.'),
    handleValidationErrors,
  ],
  getSectionByKey,
);

router.put(
  '/:key',
  requireAdmin,
  [
    param('key').isString().trim().notEmpty().withMessage('Section key is required.'),
    body('eyebrow').optional().isString(),
    body('title').optional().isString(),
    body('subtitle').optional().isString(),
    body('body').optional().isString(),
    body('items').optional().isArray(),
    body('images').optional().isArray(),
    body('order').optional().isNumeric(),
    body('visible').optional().isBoolean(),
    handleValidationErrors,
  ],
  updateSectionByKey,
);

export default router;
