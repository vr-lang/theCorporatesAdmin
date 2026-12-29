import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const galleryImageSchema = new mongoose.Schema(
  {
    image: { type: imageSchema, required: true },
    alt: { type: String, default: '', trim: true },
    category: { type: String, default: 'General', trim: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export const GalleryImage = mongoose.model('GalleryImage', galleryImageSchema);
