import express from 'express';
import { 
  getAllClubs, 
  getClubById, 
  createClub, 
  updateClub, 
  deleteClub,
  getClubMembers,
  addMemberToClub,
  removeMemberFromClub,
  getClubActivities
} from '../controllers/clubsController.js';

const router = express.Router();

// Public routes
router.get('/', getAllClubs);
router.get('/:id', getClubById);
router.get('/:id/members', getClubMembers);
router.get('/:id/activities', getClubActivities);

// Protected routes (admin only)
router.post('/', createClub);
router.put('/:id', updateClub);
router.delete('/:id', deleteClub);
router.post('/:id/members', addMemberToClub);
router.delete('/:id/members/:memberId', removeMemberFromClub);

export default router;
