import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const eventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    tagline: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    highlights: { type: [String], default: [] },
    chips: { type: [String], default: [] },
    images: { type: [imageSchema], default: [] },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export const Event = mongoose.model('Event', eventSchema);
