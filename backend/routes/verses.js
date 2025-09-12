import express from 'express';
import {
  getAllVerses,
  getVerseById,
  getDailyVerse,
  getFeaturedVerses,
  searchVerses,
  createVerse,
  updateVerse,
  deleteVerse,
  likeVerse,
  shareVerse
} from '../controllers/versesController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllVerses);
router.get('/daily', getDailyVerse);
router.get('/featured', getFeaturedVerses);
router.get('/search', searchVerses);
router.get('/:id', getVerseById);
router.post('/:id/like', likeVerse);
router.post('/:id/share', shareVerse);

// Protected routes (admin only)
router.post('/', authenticate, requireAdmin, createVerse);
router.put('/:id', authenticate, requireAdmin, updateVerse);
router.delete('/:id', authenticate, requireAdmin, deleteVerse);

export default router;