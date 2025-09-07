import Contact from '../models/Contact.js';
import { notifyAdmins } from '../config/mailer.js';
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
    
    const submission = await Contact.findByIdAndUpdate(
      id,
      { 
        status: status || 'read',
        adminNotes: adminNotes || '',
        updatedAt: new Date()
      },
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