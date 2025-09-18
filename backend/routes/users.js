import express from 'express';
import { 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser,
  userLogin,
  userRegister,
  getUserProfile,
  updateUserProfile,
  testUserLogin
} from '../controllers/usersController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Authentication routes
router.post('/login', userLogin);
router.post('/register', userRegister);

// User profile routes (protected)
router.get('/profile', authenticate, getUserProfile);
router.put('/profile', authenticate, updateUserProfile);

// Admin routes (protected)
router.get('/', authenticate, requireAdmin, getAllUsers);
router.get('/:id', authenticate, requireAdmin, getUserById);
router.post('/', authenticate, requireAdmin, createUser);
router.put('/:id', authenticate, requireAdmin, updateUser);
router.delete('/:id', authenticate, requireAdmin, deleteUser);
router.post('/test-login', authenticate, requireAdmin, testUserLogin);

export default router;
