import { sendMail } from '../config/mailer.js';
import { getRegistrationEmailTemplate, getEmailSubject } from '../templates/emailTemplates.js';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import User from '../models/User.js';

// Send registration notification email
export const sendRegistrationNotification = async (registrationId, notificationType, additionalData = {}) => {
  try {
    // Get registration with populated data
    const registration = await Registration.findById(registrationId)
      .populate('event', 'title startDate endDate location')
      .populate('user', 'name email phone club');

    if (!registration) {
      console.error('Registration not found:', registrationId);
      return { success: false, error: 'Registration not found' };
    }

    // Get user email from registration data or populated user
    const userEmail = registration.user?.email || registration.registrationData?.email;
    const userName = registration.user?.name || 
                    `${registration.registrationData?.fullName || 'Valued Member'}`;

    if (!userEmail) {
      console.error('No email found for registration:', registrationId);
      return { success: false, error: 'No email found for registration' };
    }

    // Prepare email data
    const emailData = {
      registration,
      event: registration.event,
      user: {
        name: userName,
        email: userEmail
      },
      ...additionalData
    };

    // Get email template and subject
    const htmlContent = getRegistrationEmailTemplate(notificationType, emailData);
    const subject = getEmailSubject(notificationType, registration.event?.title || 'Event');

    // Send email
    await sendMail({
      to: userEmail,
      subject,
      html: htmlContent
    });

    console.log(`Registration notification sent to ${userEmail} for ${notificationType}`);
    return { success: true, message: 'Email sent successfully' };

  } catch (error) {
    console.error('Error sending registration notification:', error);
    return { success: false, error: error.message };
  }
};

// Send bulk registration notifications
export const sendBulkRegistrationNotifications = async (registrationIds, notificationType, additionalData = {}) => {
  const results = [];
  
  for (const registrationId of registrationIds) {
    const result = await sendRegistrationNotification(registrationId, notificationType, additionalData);
    results.push({ registrationId, ...result });
  }
  
  return results;
};

// Send admin notification about new registration
export const sendAdminRegistrationNotification = async (registrationId) => {
  try {
    // Check if email configuration is available
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('Email configuration not available, skipping admin notification');
      return { success: false, error: 'Email configuration not available' };
    }
    const registration = await Registration.findById(registrationId)
      .populate('event', 'title startDate endDate location')
      .populate('user', 'name email phone club');

    if (!registration) {
      return { success: false, error: 'Registration not found' };
    }

    const userEmail = registration.user?.email || registration.registrationData?.email;
    const userName = registration.user?.name || 
                    `${registration.registrationData?.fullName || 'Unknown User'}`;

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@ayrwanda.org';
    
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1e40af; color: white; padding: 20px; text-align: center;">
          <h1>New Event Registration</h1>
          <p>Adventist Youth Rwanda Admin</p>
        </div>
        <div style="padding: 30px; background: #f8fafc;">
          <h2>New Registration Received</h2>
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #1e40af;">
            <h3>Registration Details</h3>
            <p><strong>Event:</strong> ${registration.event?.title || 'N/A'}</p>
            <p><strong>Date:</strong> ${registration.event?.startDate ? new Date(registration.event.startDate).toLocaleDateString() : 'TBA'}</p>
            <p><strong>Location:</strong> ${registration.event?.location || 'TBA'}</p>
            <p><strong>Registrant:</strong> ${userName}</p>
            <p><strong>Email:</strong> ${userEmail}</p>
            <p><strong>Phone:</strong> ${registration.registrationData?.phone || 'N/A'}</p>
            <p><strong>Club:</strong> ${registration.registrationData?.club || 'None'}</p>
            <p><strong>Registration Date:</strong> ${new Date(registration.registrationDate).toLocaleDateString()}</p>
          </div>
          <p>Please review and update the registration status in the admin panel.</p>
        </div>
        <div style="background: #374151; color: white; padding: 20px; text-align: center; font-size: 14px;">
          <p>Adventist Youth Rwanda Union - Admin Panel</p>
        </div>
      </div>
    `;

    await sendMail({
      to: adminEmail,
      subject: `New Registration - ${registration.event?.title || 'Event'}`,
      html: htmlContent
    });

    console.log(`Admin notification sent for registration: ${registrationId}`);
    return { success: true, message: 'Admin notification sent successfully' };

  } catch (error) {
    console.error('Error sending admin notification:', error);
    return { success: false, error: error.message };
  }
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
