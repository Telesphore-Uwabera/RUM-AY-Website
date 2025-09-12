import Contact from '../models/Contact.js';
import { notifyAdmins, sendMail } from '../config/mailer.js';
import { createNotification } from './notificationsController.js';

// Submit contact form
export const submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields'
      });
    }

    // Create contact submission
    const contactSubmission = new Contact({
      name,
      email,
      phone: phone || '',
      subject,
      message,
      status: 'new',
      submittedAt: new Date()
    });

    await contactSubmission.save();

    // Notify admin by email
    try {
      await notifyAdmins(
        `New Contact: ${subject}`,
        `<h2>New Contact Message</h2>
         <p><strong>Name:</strong> ${name}</p>
         <p><strong>Email:</strong> ${email}</p>
         <p><strong>Phone:</strong> ${phone || ''}</p>
         <p><strong>Subject:</strong> ${subject}</p>
         <p><strong>Message:</strong></p>
         <p>${(message || '').replace(/\n/g, '<br/>')}</p>`
      );
    } catch (e) {
      console.error('Failed to send contact notification email:', e.message);
    }

    try {
      await createNotification({
        title: 'New Contact',
        message: `${name} submitted a contact message: ${subject}`,
        type: 'info',
        category: 'contact',
        priority: 'normal'
      });
    } catch (e) {
      console.error('Failed to create contact notification:', e.message);
    }

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully! We will get back to you soon.',
      data: {
        id: contactSubmission._id,
        submittedAt: contactSubmission.submittedAt
      }
    });
  } catch (error) {
    console.error('Contact form submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
      error: error.message
    });
  }
};

// Get all contact submissions (admin only)
export const getAllContactSubmissions = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    
    const query = {};
    if (status) query.status = status;
    
    const skip = (page - 1) * limit;
    
    const submissions = await Contact.find(query)
      .sort({ submittedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Contact.countDocuments(query);
    
    res.json({
      success: true,
      data: submissions,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get contact submissions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact submissions',
      error: error.message
    });
  }
};

// Update contact submission status (admin only)
export const updateContactStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;
    
    const updateData = { 
      status: status || 'read',
      adminNotes: adminNotes || '',
      updatedAt: new Date()
    };

    // Set readAt when status changes to 'read'
    if (status === 'read') {
      updateData.readAt = new Date();
    }

    // Set repliedAt when status changes to 'replied'
    if (status === 'replied') {
      updateData.repliedAt = new Date();
    }
    
    const submission = await Contact.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );
    
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Contact submission updated successfully',
      data: submission
    });

    // Notify admin about status change
    try {
      await notifyAdmins(
        `Contact Updated: ${submission.subject}`,
        `<h2>Contact Status Updated</h2>
         <p><strong>Name:</strong> ${submission.name}</p>
         <p><strong>Status:</strong> ${submission.status}</p>
         <p><strong>Notes:</strong> ${submission.adminNotes || ''}</p>`
      );
    } catch (e) {
      console.error('Failed to send contact status email:', e.message);
    }

    try {
      await createNotification({
        title: 'Contact Updated',
        message: `Contact from ${submission.name} marked as ${submission.status}`,
        type: 'info',
        category: 'contact',
        priority: 'low'
      });
    } catch (e) {
      console.error('Failed to create contact status notification:', e.message);
    }
  } catch (error) {
    console.error('Update contact status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update contact submission',
      error: error.message
    });
  }
};

// Delete contact submission (admin only)
export const deleteContactSubmission = async (req, res) => {
  try {
    const { id } = req.params;
    
    const submission = await Contact.findByIdAndDelete(id);
    
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Contact submission deleted successfully'
    });
  } catch (error) {
    console.error('Delete contact submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete contact submission',
      error: error.message
    });
  }
};

// Reply to contact submission (admin only)
export const replyToContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { replyMessage, adminName } = req.body;
    
    if (!replyMessage) {
      return res.status(400).json({
        success: false,
        message: 'Reply message is required'
      });
    }

    // Find the contact submission
    const contact = await Contact.findById(id);
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact submission not found'
      });
    }

    // Send reply email to the user
    try {
      await sendMail({
        to: contact.email,
        subject: `Re: ${contact.subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); color: white; padding: 20px; text-align: center;">
              <h1 style="margin: 0; font-size: 24px;">Adventist Youth Rwanda Union Mission</h1>
              <p style="margin: 5px 0 0 0; opacity: 0.9;">Response to your inquiry</p>
            </div>
            
            <div style="padding: 30px; background: #f8fafc;">
              <h2 style="color: #1e40af; margin-bottom: 20px;">Hello ${contact.name},</h2>
              
              <p style="color: #374151; line-height: 1.6; margin-bottom: 20px;">
                Thank you for contacting us. Here is our response to your inquiry:
              </p>
              
              <div style="background: white; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6; margin-bottom: 20px;">
                <p style="color: #374151; line-height: 1.6; margin: 0; white-space: pre-wrap;">${replyMessage}</p>
              </div>
              
              <div style="background: #f1f5f9; padding: 15px; border-radius: 6px; margin-bottom: 20px;">
                <h3 style="color: #1e40af; margin: 0 0 10px 0; font-size: 16px;">Your Original Message:</h3>
                <p style="color: #6b7280; margin: 0; font-size: 14px; line-height: 1.5;">
                  <strong>Subject:</strong> ${contact.subject}<br>
                  <strong>Message:</strong> ${contact.message}
                </p>
              </div>
              
              <p style="color: #374151; line-height: 1.6; margin-bottom: 20px;">
                If you have any further questions, please don't hesitate to contact us again.
              </p>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}" 
                   style="background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                  Visit Our Website
                </a>
              </div>
            </div>
            
            <div style="background: #1f2937; color: #9ca3af; padding: 20px; text-align: center; font-size: 12px;">
              <p style="margin: 0;">Adventist Youth Rwanda Union Mission</p>
              <p style="margin: 5px 0 0 0;">This is an automated response. Please do not reply to this email.</p>
            </div>
          </div>
        `
      });

      // Update contact status to 'replied'
      await Contact.findByIdAndUpdate(id, {
        status: 'replied',
        repliedAt: new Date(),
        updatedAt: new Date()
      });

      // Create notification
      try {
        await createNotification({
          title: 'Contact Reply Sent',
          message: `Replied to ${contact.name} (${contact.email})`,
          type: 'success',
          category: 'contact',
          priority: 'normal'
        });
      } catch (e) {
        console.error('Failed to create reply notification:', e.message);
      }

      res.json({
        success: true,
        message: 'Reply sent successfully to user',
        data: {
          contactId: contact._id,
          userEmail: contact.email,
          repliedAt: new Date()
        }
      });

    } catch (emailError) {
      console.error('Failed to send reply email:', emailError);
      res.status(500).json({
        success: false,
        message: 'Failed to send reply email. Please check your email configuration.',
        error: emailError.message
      });
    }

  } catch (error) {
    console.error('Reply to contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send reply',
      error: error.message
    });
  }
};