import express from 'express';
import {
  getLatestNews,
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  incrementViews,
  likeNews,
  shareNews
} from '../controllers/newsController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { uploadNewsImages } from '../controllers/newsController.js';

const router = express.Router();

// Public routes
router.get('/latest', getLatestNews);
router.get('/', getAllNews);
router.get('/:id', getNewsById);
router.post('/:id/views', incrementViews);
router.post('/:id/like', likeNews);
router.post('/:id/share', shareNews);

// Protected routes (admin only)
router.post('/', authenticate, requireAdmin, uploadNewsImages, createNews);
router.put('/:id', authenticate, requireAdmin, uploadNewsImages, updateNews);
router.delete('/:id', authenticate, requireAdmin, deleteNews);

export default router;
