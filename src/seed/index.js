import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { pathToFileURL } from 'node:url';
import { connectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';
import { CoreTeam } from '../models/CoreTeam.js';
import { Event } from '../models/Event.js';
import { Faculty } from '../models/Faculty.js';
import { GalleryImage } from '../models/GalleryImage.js';
import { Section } from '../models/Section.js';
import { Settings } from '../models/Settings.js';
import {
  SEED_CORE_TEAM,
  SEED_EVENTS,
  SEED_FACULTY,
  SEED_GALLERY,
  SEED_SECTIONS,
  SEED_SETTINGS,
} from './seedData.js';

export async function seedDatabase({
  adminEmail = process.env.ADMIN_EMAIL,
  adminPassword = process.env.ADMIN_PASSWORD,
} = {}) {
  const summary = {
    sections: 0,
    events: 0,
    faculty: 0,
    team: 0,
    gallery: 0,
    settings: 0,
    admin: false,
  };

  // 1. Seed single Admin user from ADMIN_EMAIL / ADMIN_PASSWORD (idempotent upsert)
  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in server/.env to seed admin.');
  }

  const normalizedEmail = String(adminEmail).trim().toLowerCase();
  const passwordHash = await bcrypt.hash(String(adminPassword), 12);
  await Admin.findOneAndUpdate(
    { email: normalizedEmail },
    { $set: { email: normalizedEmail, passwordHash } },
    { upsert: true, new: true },
  );
  summary.admin = true;
  console.log(`[Seed] Admin ready: ${normalizedEmail}`);

  // 2. Seed single Settings document
  await Settings.findOneAndUpdate(
    { singletonKey: 'default' },
    { $set: SEED_SETTINGS },
    { upsert: true, new: true },
  );
  summary.settings = 1;
  console.log('[Seed] Settings upserted: 1 document');

  // 3. Seed Sections (upsert by unique key)
  for (const section of SEED_SECTIONS) {
    await Section.findOneAndUpdate(
      { key: section.key },
      { $set: section },
      { upsert: true, new: true },
    );
    summary.sections += 1;
  }
  console.log(`[Seed] Sections upserted: ${summary.sections}`);

  // 4. Seed 4 Events (upsert by name)
  for (const ev of SEED_EVENTS) {
    await Event.findOneAndUpdate(
      { name: ev.name },
      { $set: ev },
      { upsert: true, new: true },
    );
    summary.events += 1;
  }
  console.log(`[Seed] Events upserted: ${summary.events}`);

  // 5. Seed 27 Faculty members (upsert by name)
  for (const fac of SEED_FACULTY) {
    await Faculty.findOneAndUpdate(
      { name: fac.name },
      { $set: fac },
      { upsert: true, new: true },
    );
    summary.faculty += 1;
  }
  console.log(`[Seed] Faculty upserted: ${summary.faculty}`);

  // 6. Seed 21 Core Team members (upsert by order + post)
  for (const member of SEED_CORE_TEAM) {
    await CoreTeam.findOneAndUpdate(
      { order: member.order, post: member.post },
      { $set: member },
      { upsert: true, new: true },
    );
    summary.team += 1;
  }
  console.log(`[Seed] Core team upserted: ${summary.team}`);

  // 7. Seed 13 Gallery items (upsert by image.url)
  for (const item of SEED_GALLERY) {
    await GalleryImage.findOneAndUpdate(
      { 'image.url': item.image.url },
      { $set: item },
      { upsert: true, new: true },
    );
    summary.gallery += 1;
  }
  console.log(`[Seed] Gallery images upserted: ${summary.gallery}`);

  return summary;
}

const isMainModule =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule) {
  connectDB()
    .then(() => seedDatabase())
    .then((summary) => {
      console.log('[Seed] Completed successfully:', summary);
      return mongoose.disconnect();
    })
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[Seed] Failed:', err.message);
      mongoose.disconnect().catch(() => {});
      process.exit(1);
    });
}
