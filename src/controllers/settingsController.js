import { Settings } from '../models/Settings.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { cleanupCloudinaryIds, findRemovedPublicIds } from '../utils/cloudinaryCleanup.js';

export const getSettings = asyncHandler(async (_req, res) => {
  let settings = await Settings.findOne({ singletonKey: 'default' }).lean();
  if (!settings) {
    settings = await Settings.create({ singletonKey: 'default' });
  }
  res.json({ success: true, data: settings });
});

export const updateSettings = asyncHandler(async (req, res) => {
  let existing = await Settings.findOne({ singletonKey: 'default' });
  if (!existing) {
    existing = new Settings({ singletonKey: 'default' });
  }

  const oldSnapshot = existing.toObject();
  const allowedFields = [
    'siteName',
    'tagline',
    'logo',
    'footerText',
    'joinUsLink',
    'socials',
    'contactPersons',
  ];

  const updates = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  const removedIds =
    updates.logo !== undefined ? findRemovedPublicIds(oldSnapshot, { logo: updates.logo }) : [];

  Object.assign(existing, updates);
  const updated = await existing.save();

  if (removedIds.length > 0) {
    await cleanupCloudinaryIds(removedIds);
  }

  res.json({ success: true, data: updated });
});
