import express from 'express';
import { testEmail, checkEmailHealth, testRegistrationNotification } from '../controllers/testController.js';

const router = express.Router();

// Test email functionality
router.post('/email', testEmail);

// Check email service health
router.get('/email/health', checkEmailHealth);

// Test registration notification
router.post('/registration-notification', testRegistrationNotification);

export default router;
