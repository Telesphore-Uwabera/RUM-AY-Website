import express from 'express';
import {
  submitContactForm,
  getAllContactSubmissions,
  updateContactStatus,
  deleteContactSubmission
} from '../controllers/contactController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/', submitContactForm);

// Protected routes (admin only)
router.get('/', authenticate, requireAdmin, getAllContactSubmissions);
router.put('/:id', authenticate, requireAdmin, updateContactStatus);
router.delete('/:id', authenticate, requireAdmin, deleteContactSubmission);

export default router;