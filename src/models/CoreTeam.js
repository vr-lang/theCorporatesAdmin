import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const coreTeamSchema = new mongoose.Schema(
  {
    name: { type: String, default: '', trim: true },
    post: { type: String, required: true, trim: true },
    photo: { type: imageSchema, default: () => ({ url: '', publicId: '', alt: '' }) },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export const CoreTeam = mongoose.model('CoreTeam', coreTeamSchema);
