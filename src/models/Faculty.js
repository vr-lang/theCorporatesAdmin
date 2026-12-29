import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const facultySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    designation: { type: String, default: 'Department of Commerce', trim: true },
    photo: { type: imageSchema, default: () => ({ url: '', publicId: '', alt: '' }) },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export const Faculty = mongoose.model('Faculty', facultySchema);
