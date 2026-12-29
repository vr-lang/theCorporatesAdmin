import { deleteFromCloudinary, uploadBufferToCloudinary } from '../config/cloudinary.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { resolveUploadFolder } from '../utils/folderHelper.js';

export const uploadSingleImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new AppError('No image file provided (field name "image").', 400);
  }
  const folder = resolveUploadFolder(req.body?.folder || req.query?.folder);
  const uploaded = await uploadBufferToCloudinary(req.file.buffer, folder);
  res.status(201).json({ success: true, data: uploaded });
});

export const uploadMultipleImages = asyncHandler(async (req, res) => {
  if (!Array.isArray(req.files) || req.files.length === 0) {
    throw new AppError('No image files provided (field name "images").', 400);
  }
  const folder = resolveUploadFolder(req.body?.folder || req.query?.folder);
  const results = await Promise.all(
    req.files.map((file) => uploadBufferToCloudinary(file.buffer, folder)),
  );
  res.status(201).json({ success: true, data: results });
});

export const deleteUploadedImage = asyncHandler(async (req, res) => {
  const rawId = req.params.publicId || req.params[0] || '';
  const publicId = decodeURIComponent(rawId).trim();
  if (!publicId) {
    throw new AppError('Cloudinary publicId is required.', 400);
  }
  const result = await deleteFromCloudinary(publicId);
  if (!result) {
    throw new AppError('Cloudinary is not configured.', 500);
  }
  if (result.result === 'not found') {
    throw new AppError(`Image "${publicId}" was not found in Cloudinary.`, 404);
  }
  res.json({ success: true, data: { publicId, result: result.result } });
});
