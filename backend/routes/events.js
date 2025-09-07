import express from 'express';
import {
  getAllEvents,
  getEventById,
  getUpcomingEvents,
  getFeaturedEvents,
  getEventsByType,
  createEvent,
  updateEvent,
  deleteEvent,
  updateEventRegistrationCount,
  uploadEventImages
} from '../controllers/eventsController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { parseFormData } from '../middleware/parseFormData.js';

const router = express.Router();

// Public routes
router.get('/', getAllEvents);
router.get('/upcoming', getUpcomingEvents);
router.get('/featured', getFeaturedEvents);
router.get('/type/:type', getEventsByType);
router.get('/:id', getEventById);

// Protected routes (admin only)
router.post('/', authenticate, requireAdmin, uploadEventImages, parseFormData, createEvent);
router.put('/:id', authenticate, requireAdmin, uploadEventImages, parseFormData, updateEvent);
router.delete('/:id', authenticate, requireAdmin, deleteEvent);
router.put('/:id/registration-count', authenticate, requireAdmin, updateEventRegistrationCount);

export default router;