import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const sectionItemSchema = new mongoose.Schema(
  {
    title: { type: String, default: '', trim: true },
    text: { type: String, default: '', trim: true },
    icon: { type: String, default: '', trim: true },
  },
  { _id: false },
);

const sectionSchema = new mongoose.Schema(
  {
    page: {
      type: String,
      required: true,
      enum: ['home', 'about', 'gallery', 'faculty', 'contact'],
      index: true,
    },
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    eyebrow: { type: String, default: '', trim: true },
    title: { type: String, default: '', trim: true },
    subtitle: { type: String, default: '', trim: true },
    body: { type: String, default: '', trim: true },
    items: { type: [sectionItemSchema], default: [] },
    images: { type: [imageSchema], default: [] },
    order: { type: Number, default: 0, index: true },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const Section = mongoose.model('Section', sectionSchema);
