import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  cleanupCloudinaryIds,
  collectPublicIds,
  findRemovedPublicIds,
} from '../utils/cloudinaryCleanup.js';

export function createCollectionController(Model, { label, allowedFields, imageFields }) {
  const listItems = asyncHandler(async (_req, res) => {
    const docs = await Model.find({}).sort({ order: 1, createdAt: 1 }).lean();
    res.json({ success: true, data: docs });
  });

  const createItem = asyncHandler(async (req, res) => {
    const payload = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        payload[field] = req.body[field];
      }
    }
    const created = await Model.create(payload);
    res.status(201).json({ success: true, data: created });
  });

  const updateItem = asyncHandler(async (req, res) => {
    const existing = await Model.findById(req.params.id);
    if (!existing) {
      throw new AppError(`${label} not found.`, 404);
    }

    const oldSnapshot = existing.toObject();
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // Build prospective image state only for fields that are changing
    const nextImageSnapshot = { ...oldSnapshot };
    let imageFieldUpdated = false;
    for (const imgField of imageFields) {
      if (updates[imgField] !== undefined) {
        nextImageSnapshot[imgField] = updates[imgField];
        imageFieldUpdated = true;
      }
    }

    const removedIds = imageFieldUpdated ? findRemovedPublicIds(oldSnapshot, nextImageSnapshot) : [];

    Object.assign(existing, updates);
    const updated = await existing.save();

    if (removedIds.length > 0) {
      await cleanupCloudinaryIds(removedIds);
    }

    res.json({ success: true, data: updated });
  });

  const deleteItem = asyncHandler(async (req, res) => {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      throw new AppError(`${label} not found.`, 404);
    }

    const publicIds = collectPublicIds(deleted.toObject());
    if (publicIds.length > 0) {
      await cleanupCloudinaryIds(publicIds);
    }

    res.json({ success: true, data: { deletedId: deleted._id } });
  });

  const reorderItems = asyncHandler(async (req, res) => {
    const entries = req.body;
    const ops = entries.map((entry) => ({
      updateOne: {
        filter: { _id: entry.id },
        update: { $set: { order: Number(entry.order) } },
      },
    }));

    if (ops.length > 0) {
      await Model.bulkWrite(ops);
    }

    const refreshed = await Model.find({}).sort({ order: 1, createdAt: 1 }).lean();
    res.json({ success: true, data: refreshed });
  });

  return {
    listItems,
    createItem,
    updateItem,
    deleteItem,
    reorderItems,
  };
}
