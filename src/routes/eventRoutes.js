import { body } from 'express-validator';
import { Event } from '../models/Event.js';
import { createCollectionRouter } from './crudRouterFactory.js';

export default createCollectionRouter(Event, {
  label: 'Event',
  allowedFields: ['name', 'tagline', 'description', 'highlights', 'chips', 'images', 'order'],
  imageFields: ['images'],
  createValidators: [
    body('name').isString().trim().notEmpty().withMessage('Event name is required.'),
    body('tagline').optional().isString(),
    body('description').optional().isString(),
    body('highlights').optional().isArray(),
    body('chips').optional().isArray(),
    body('images').optional().isArray(),
    body('order').optional().isNumeric(),
  ],
  updateValidators: [
    body('name').optional().isString().trim().notEmpty(),
    body('tagline').optional().isString(),
    body('description').optional().isString(),
    body('highlights').optional().isArray(),
    body('chips').optional().isArray(),
    body('images').optional().isArray(),
    body('order').optional().isNumeric(),
  ],
});
