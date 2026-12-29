import { Section } from '../models/Section.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { cleanupCloudinaryIds, findRemovedPublicIds } from '../utils/cloudinaryCleanup.js';

export const listSections = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.page) {
    filter.page = String(req.query.page).trim().toLowerCase();
  }
  const sections = await Section.find(filter).sort({ order: 1, key: 1 }).lean();
  res.json({ success: true, data: sections });
});

export const getSectionByKey = asyncHandler(async (req, res) => {
  const key = String(req.params.key).trim().toLowerCase();
  const section = await Section.findOne({ key }).lean();
  if (!section) {
    throw new AppError(`Section "${key}" not found.`, 404);
  }
  res.json({ success: true, data: section });
});

export const updateSectionByKey = asyncHandler(async (req, res) => {
  const key = String(req.params.key).trim().toLowerCase();
  const existing = await Section.findOne({ key });
  if (!existing) {
    throw new AppError(`Section "${key}" not found.`, 404);
  }

  const allowedFields = ['eyebrow', 'title', 'subtitle', 'body', 'items', 'images', 'order', 'visible'];
  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const oldSnapshot = existing.toObject();
  const removedIds =
    updates.images !== undefined ? findRemovedPublicIds(oldSnapshot, { images: updates.images }) : [];

  Object.assign(existing, updates);
  const updated = await existing.save();

  if (removedIds.length > 0) {
    await cleanupCloudinaryIds(removedIds);
  }

  res.json({ success: true, data: updated });
});
