import { Router } from 'express';
import adminRoutes from './adminRoutes.js';
import eventRoutes from './eventRoutes.js';
import facultyRoutes from './facultyRoutes.js';
import galleryRoutes from './galleryRoutes.js';
import sectionRoutes from './sectionRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import sponsorRoutes from './sponsorRoutes.js';
import submissionRoutes from './submissionRoutes.js';
import teamRoutes from './teamRoutes.js';
import uploadRoutes from './uploadRoutes.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.use('/admin', adminRoutes);
router.use('/sections', sectionRoutes);
router.use('/events', eventRoutes);
router.use('/faculty', facultyRoutes);
router.use('/team', teamRoutes);
router.use('/sponsors', sponsorRoutes);
router.use('/gallery', galleryRoutes);
router.use('/settings', settingsRoutes);
router.use('/submissions', submissionRoutes);
router.use('/upload', uploadRoutes);

export default router;
