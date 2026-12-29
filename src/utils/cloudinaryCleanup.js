import { deleteFromCloudinary } from '../config/cloudinary.js';

export function collectPublicIds(doc) {
  if (!doc) return [];
  const ids = [];
  const addId = (obj) => {
    if (obj && typeof obj.publicId === 'string' && obj.publicId.trim()) {
      ids.push(obj.publicId.trim());
    }
  };

  addId(doc.photo);
  addId(doc.logo);
  addId(doc.image);

  if (Array.isArray(doc.images)) {
    doc.images.forEach(addId);
  }

  return [...new Set(ids)];
}

export function findRemovedPublicIds(oldDoc, nextDoc) {
  const oldIds = collectPublicIds(oldDoc);
  if (oldIds.length === 0) return [];
  const remaining = new Set(collectPublicIds(nextDoc));
  return oldIds.filter((id) => !remaining.has(id));
}

export async function cleanupCloudinaryIds(publicIds) {
  if (!Array.isArray(publicIds) || publicIds.length === 0) return;
  const uniqueIds = [...new Set(publicIds.filter((id) => typeof id === 'string' && id.trim()))];
  if (uniqueIds.length === 0) return;

  await Promise.allSettled(
    uniqueIds.map((id) =>
      deleteFromCloudinary(id).catch((err) => {
        console.warn(`[Cloudinary] Failed cleanup for "${id}":`, err.message);
      }),
    ),
  );
}
