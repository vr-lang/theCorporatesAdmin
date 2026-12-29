import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const sponsorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    logo: { type: imageSchema, default: () => ({ url: '', publicId: '', alt: '' }) },
    website: { type: String, default: '', trim: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export const Sponsor = mongoose.model('Sponsor', sponsorSchema);
