import { sendMail } from '../config/mailer.js';
import { getRegistrationEmailTemplate, getEmailSubject } from '../templates/emailTemplates.js';
import Event from '../models/Event.js';
import User from '../models/User.js';

// Send registration notification email
export const sendRegistrationNotification = async (registrationId, notificationType, additionalData = {}) => {
  console.log('Registration functionality has been removed. Email notification skipped.');
  return { success: false, error: 'Registration functionality has been removed' };
};

// Send bulk registration notifications
export const sendBulkRegistrationNotifications = async (registrationIds, notificationType, additionalData = {}) => {
  console.log('Registration functionality has been removed. Bulk email notifications skipped.');
  return registrationIds.map(id => ({ registrationId: id, success: false, error: 'Registration functionality has been removed' }));
};

// Send admin notification about new registration
export const sendAdminRegistrationNotification = async (registrationId) => {
  console.log('Registration functionality has been removed. Admin notification skipped.');
  return { success: false, error: 'Registration functionality has been removed' };
};

// Test email functionality
export const testEmailService = async (testEmail = 'test@example.com') => {
  try {
    const testData = {
      registration: {
        _id: 'test123',
        status: 'Pending',
        registrationDate: new Date()
      },
      event: {
        title: 'Test Event',
        startDate: new Date(),
        location: 'Test Location'
      },
      user: {
        name: 'Test User',
        email: testEmail
      }
    };

    const htmlContent = getRegistrationEmailTemplate('registration_created', testData);
    const subject = getEmailSubject('registration_created', 'Test Event');

    await sendMail({
      to: testEmail,
      subject,
      html: htmlContent
    });

    console.log(`Test email sent to ${testEmail}`);
    return { success: true, message: 'Test email sent successfully' };

  } catch (error) {
    console.error('Error sending test email:', error);
    return { success: false, error: error.message };
  }
};
