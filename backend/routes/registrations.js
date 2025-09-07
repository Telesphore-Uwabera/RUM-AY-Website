import express from 'express';
import { 
  getAllRegistrations, 
  getRegistrationById, 
  createRegistration, 
  updateRegistration, 
  deleteRegistration,
  getRegistrationsByEvent,
  getUserRegistrations,
  approveRegistration,
  rejectRegistration,
  getRegistrationStats
} from '../controllers/registrationsController.js';

const router = express.Router();

// Public routes
router.post('/', createRegistration);
router.get('/user/:userId', getUserRegistrations);

// Protected routes (admin only)
router.get('/', getAllRegistrations);
router.get('/stats', getRegistrationStats);
router.get('/event/:eventId', getRegistrationsByEvent);
router.get('/:id', getRegistrationById);
router.put('/:id', updateRegistration);
router.delete('/:id', deleteRegistration);
router.put('/:id/approve', approveRegistration);
router.put('/:id/reject', rejectRegistration);

export default router;
