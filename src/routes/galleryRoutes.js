import { body } from 'express-validator';
import { GalleryImage } from '../models/GalleryImage.js';
import { createCollectionRouter } from './crudRouterFactory.js';

export default createCollectionRouter(GalleryImage, {
  label: 'Gallery image',
  allowedFields: ['image', 'alt', 'category', 'order'],
  imageFields: ['image'],
  createValidators: [
    body('image').isObject().withMessage('Image object is required.'),
    body('alt').optional().isString(),
    body('category').optional().isString(),
    body('order').optional().isNumeric(),
  ],
  updateValidators: [
    body('image').optional().isObject(),
    body('alt').optional().isString(),
    body('category').optional().isString(),
    body('order').optional().isNumeric(),
  ],
});
