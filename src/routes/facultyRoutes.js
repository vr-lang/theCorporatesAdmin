import { body } from 'express-validator';
import { Faculty } from '../models/Faculty.js';
import { createCollectionRouter } from './crudRouterFactory.js';

export default createCollectionRouter(Faculty, {
  label: 'Faculty',
  allowedFields: ['name', 'designation', 'photo', 'order'],
  imageFields: ['photo'],
  createValidators: [
    body('name').isString().trim().notEmpty().withMessage('Faculty name is required.'),
    body('designation').optional().isString(),
    body('photo').optional().isObject(),
    body('order').optional().isNumeric(),
  ],
  updateValidators: [
    body('name').optional().isString().trim().notEmpty(),
    body('designation').optional().isString(),
    body('photo').optional({ nullable: true }).isObject(),
    body('order').optional().isNumeric(),
  ],
});
