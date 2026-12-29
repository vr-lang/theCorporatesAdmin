import mongoose from 'mongoose';

export const imageSchema = new mongoose.Schema(
  {
    url: { type: String, default: '', trim: true },
    publicId: { type: String, default: '', trim: true },
    alt: { type: String, default: '', trim: true },
    width: { type: Number, default: null },
    height: { type: Number, default: null },
  },
  { _id: false },
);
