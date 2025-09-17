import { testEmailService } from '../services/notificationService.js';
import { healthCheckEmail } from '../config/mailer.js';

// Test email functionality
export const testEmail = async (req, res) => {
  try {
    const { email } = req.body;
    const testEmailAddress = email || 'test@example.com';

    console.log('Testing email service with:', testEmailAddress);

    // Test email service
    const result = await testEmailService(testEmailAddress);

    if (result.success) {
      res.json({
        success: true,
        message: 'Test email sent successfully',
        data: {
          testEmail: testEmailAddress,
          timestamp: new Date().toISOString()
        }
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to send test email',
        error: result.error
      });
    }
  } catch (error) {
    console.error('Test email error:', error);
    res.status(500).json({
      success: false,
      message: 'Test email failed',
      error: error.message
    });
  }
};

// Check email service health
export const checkEmailHealth = async (req, res) => {
  try {
    const healthCheck = await healthCheckEmail();
    
    res.json({
      success: true,
      message: 'Email service health check completed',
      data: {
        emailService: healthCheck,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Email health check error:', error);
    res.status(500).json({
      success: false,
      message: 'Email health check failed',
      error: error.message
    });
  }
};

// Test registration notification
export const testRegistrationNotification = async (req, res) => {
  try {
    const { email, notificationType = 'registration_created' } = req.body;
    const testEmailAddress = email || 'test@example.com';

    // Create test data
    const testData = {
      registration: {
        _id: 'test123',
        status: notificationType === 'registration_confirmed' ? 'Confirmed' : 'Pending',
        registrationDate: new Date(),
        cancellationReason: 'Test reason'
      },
      event: {
        title: 'Test Event - Youth Leadership Camp',
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        location: 'Kigali Convention Centre'
      },
      user: {
        name: 'Test User',
        email: testEmailAddress
      }
    };

    // Import the notification service
    const { sendRegistrationNotification } = await import('../services/notificationService.js');
    
    // Send test notification
    const result = await sendRegistrationNotification('test123', notificationType, testData);

    if (result.success) {
      res.json({
        success: true,
        message: `Test ${notificationType} notification sent successfully`,
        data: {
          testEmail: testEmailAddress,
          notificationType,
          timestamp: new Date().toISOString()
        }
      });
    } else {
      res.status(500).json({
        success: false,
        message: `Failed to send test ${notificationType} notification`,
        error: result.error
      });
    }
  } catch (error) {
    console.error('Test registration notification error:', error);
    res.status(500).json({
      success: false,
      message: 'Test registration notification failed',
      error: error.message
    });
  }
};
