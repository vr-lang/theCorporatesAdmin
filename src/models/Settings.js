import mongoose from 'mongoose';
import { imageSchema } from './imageSchema.js';

const contactPersonSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const settingsSchema = new mongoose.Schema(
  {
    singletonKey: { type: String, default: 'default', unique: true, select: false },
    siteName: { type: String, default: 'The Corporates', trim: true },
    tagline: { type: String, default: 'Dil Se Corporates', trim: true },
    logo: { type: imageSchema, default: () => ({ url: '', publicId: '', alt: '' }) },
    footerText: { type: String, default: '', trim: true },
    joinUsLink: { type: String, default: '', trim: true },
    socials: {
      instagram: { type: String, default: '', trim: true },
      linkedin: { type: String, default: '', trim: true },
      whatsapp: { type: String, default: '', trim: true },
    },
    contactPersons: { type: [contactPersonSchema], default: [] },
  },
  { timestamps: true },
);

export const Settings = mongoose.model('Settings', settingsSchema);
