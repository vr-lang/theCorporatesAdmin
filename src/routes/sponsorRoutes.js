import { body } from 'express-validator';
import { Sponsor } from '../models/Sponsor.js';
import { createCollectionRouter } from './crudRouterFactory.js';

export default createCollectionRouter(Sponsor, {
  label: 'Sponsor',
  allowedFields: ['name', 'logo', 'website', 'order'],
  imageFields: ['logo'],
  createValidators: [
    body('name').isString().trim().notEmpty().withMessage('Sponsor name is required.'),
    body('logo').optional().isObject(),
    body('website').optional().isString(),
    body('order').optional().isNumeric(),
  ],
  updateValidators: [
    body('name').optional().isString().trim().notEmpty(),
    body('logo').optional({ nullable: true }).isObject(),
    body('website').optional().isString(),
    body('order').optional().isNumeric(),
  ],
});
