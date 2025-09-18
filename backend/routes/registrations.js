import express from 'express';
import { 
  getAllRegistrations, 
  getRegistrationById, 
  createRegistration, 
  updateRegistration, 
  updateRegistrationStatus,
  deleteRegistration,
  getRegistrationsByEvent,
  getUserRegistrations,
  approveRegistration,
  rejectRegistration,
  getRegistrationStats
} from '../controllers/registrationsController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/', createRegistration);
router.get('/user/:userId', getUserRegistrations);

// Protected routes (admin only)
router.get('/', authenticate, requireAdmin, getAllRegistrations);
router.get('/stats', authenticate, requireAdmin, getRegistrationStats);
router.get('/event/:eventId', authenticate, requireAdmin, getRegistrationsByEvent);
router.get('/:id', authenticate, requireAdmin, getRegistrationById);
router.put('/:id', authenticate, requireAdmin, updateRegistration);
router.put('/:id/status', authenticate, requireAdmin, updateRegistrationStatus);
router.delete('/:id', authenticate, requireAdmin, deleteRegistration);
router.put('/:id/approve', authenticate, requireAdmin, approveRegistration);
router.put('/:id/reject', authenticate, requireAdmin, rejectRegistration);

export default router;
