import express from 'express';
import {
  getAllDevotions,
  getDevotionById,
  getTodaysDevotion,
  getFeaturedDevotions,
  createDevotion,
  updateDevotion,
  deleteDevotion,
  publishDevotion,
  likeDevotion,
  shareDevotion,
  uploadDevotionImage
} from '../controllers/devotionsController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { parseFormData } from '../middleware/parseFormData.js';

const router = express.Router();

// Public routes
router.get('/', getAllDevotions);
router.get('/today', getTodaysDevotion);
router.get('/featured', getFeaturedDevotions);
router.get('/:id', getDevotionById);
router.post('/:id/like', likeDevotion);
router.post('/:id/share', shareDevotion);

// Protected routes (admin only)
router.post('/', authenticate, requireAdmin, uploadDevotionImage, parseFormData, createDevotion);
router.put('/:id', authenticate, requireAdmin, parseFormData, updateDevotion);
router.delete('/:id', authenticate, requireAdmin, deleteDevotion);
router.post('/:id/publish', authenticate, requireAdmin, publishDevotion);

export default router;