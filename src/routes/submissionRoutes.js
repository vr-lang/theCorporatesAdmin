import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  createSubmission,
  deleteSubmission,
  listSubmissions,
  markSubmissionRead,
} from '../controllers/submissionController.js';
import { requireAdmin } from '../middleware/auth.js';
import { submissionRateLimiter } from '../middleware/rateLimiter.js';
import { handleValidationErrors } from '../middleware/validate.js';

const router = Router();

router.post(
  '/',
  submissionRateLimiter,
  [
    body('name').isString().trim().notEmpty().withMessage('Name is required.').isLength({ max: 120 }),
    body('contact')
      .isString()
      .trim()
      .notEmpty()
      .withMessage('Email or phone is required.')
      .isLength({ max: 160 }),
    body('subject')
      .isString()
      .trim()
      .notEmpty()
      .withMessage('Subject is required.')
      .isLength({ max: 100 }),
    body('message')
      .isString()
      .trim()
      .notEmpty()
      .withMessage('Message is required.')
      .isLength({ max: 4000 }),
    handleValidationErrors,
  ],
  createSubmission,
);

router.get('/', requireAdmin, listSubmissions);

router.patch(
  '/:id/read',
  requireAdmin,
  [
    param('id').isMongoId().withMessage('Valid submission id is required.'),
    body('read').optional().isBoolean(),
    handleValidationErrors,
  ],
  markSubmissionRead,
);

router.delete(
  '/:id',
  requireAdmin,
  [param('id').isMongoId().withMessage('Valid submission id is required.'), handleValidationErrors],
  deleteSubmission,
);

export default router;
