import express from 'express';
import {
  getAllAnnouncements,
  getAnnouncementById,
  getFeaturedAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  likeAnnouncement,
  shareAnnouncement
} from '../controllers/announcementsController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllAnnouncements);
router.get('/featured', getFeaturedAnnouncements);
router.get('/:id', getAnnouncementById);
router.post('/:id/like', likeAnnouncement);
router.post('/:id/share', shareAnnouncement);

// Protected routes (admin only)
router.post('/', authenticate, requireAdmin, createAnnouncement);
router.put('/:id', authenticate, requireAdmin, updateAnnouncement);
router.delete('/:id', authenticate, requireAdmin, deleteAnnouncement);

export default router;