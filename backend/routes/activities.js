import express from 'express';
import { getRecentActivities, getActivitiesByDateRange } from '../controllers/activitiesController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get recent activities (last 7 days)
router.get('/recent', authenticate, requireAdmin, getRecentActivities);

// Get activities by date range
router.get('/range', authenticate, requireAdmin, getActivitiesByDateRange);

export default router;
