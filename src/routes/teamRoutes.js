import { body } from 'express-validator';
import { CoreTeam } from '../models/CoreTeam.js';
import { createCollectionRouter } from './crudRouterFactory.js';

export default createCollectionRouter(CoreTeam, {
  label: 'CoreTeam member',
  allowedFields: ['name', 'post', 'photo', 'order'],
  imageFields: ['photo'],
  createValidators: [
    body('name').optional().isString(),
    body('post').isString().trim().notEmpty().withMessage('Core team post is required.'),
    body('photo').optional().isObject(),
    body('order').optional().isNumeric(),
  ],
  updateValidators: [
    body('name').optional().isString(),
    body('post').optional().isString().trim().notEmpty(),
    body('photo').optional({ nullable: true }).isObject(),
    body('order').optional().isNumeric(),
  ],
});
