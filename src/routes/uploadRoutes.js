import { Router } from 'express';
import {
  deleteUploadedImage,
  uploadMultipleImages,
  uploadSingleImage,
} from '../controllers/uploadController.js';
import { requireAdmin } from '../middleware/auth.js';
import { uploadMultipleMiddleware, uploadSingleMiddleware } from '../middleware/upload.js';

const router = Router();

router.post('/', requireAdmin, uploadSingleMiddleware, uploadSingleImage);
router.post('/multiple', requireAdmin, uploadMultipleMiddleware, uploadMultipleImages);
router.delete('/:publicId', requireAdmin, deleteUploadedImage);
router.delete('/*', requireAdmin, deleteUploadedImage);

export default router;
