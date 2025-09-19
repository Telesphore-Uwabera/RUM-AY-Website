import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import User from '../models/User.js';
import { sendRegistrationNotification, sendAdminRegistrationNotification } from '../services/notificationService.js';

// Mock events data for reference
let events = [
  { id: '1', title: 'Youth Leadership Camp', maxParticipants: 50 },
  { id: '2', title: 'Community Service Day', maxParticipants: 100 },
  { id: '3', title: 'Bible Study Workshop', maxParticipants: 30 }
];

// Mock users data for reference
let users = [
  { id: '2', firstName: 'Rukundo', lastName: 'Isaie', email: 'rukundo@ayrwanda.org' },
  { id: '3', firstName: 'John', lastName: 'Doe', email: 'john@example.com' },
  { id: '4', firstName: 'Sarah', lastName: 'Wilson', email: 'sarah@example.com' }
];

// Get all registrations (Admin only)
export const getAllRegistrations = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, eventId } = req.query;
    
    // Build query
    const query = { isActive: true };
    
    if (status) {
      query.status = status;
    }
    
    if (eventId) {
      query.event = eventId;
    }
    
    // Calculate pagination
    const skip = (page - 1) * limit;
    
    // Fetch registrations with populated data
    const registrations = await Registration.find(query)
      .populate('event', 'title startDate endDate location')
      .populate('user', 'firstName lastName email phone club')
      .sort({ registrationDate: -1 })
      .skip(skip)
      .limit(parseInt(limit));
    
    // Get total count
    const totalRegistrations = await Registration.countDocuments(query);
    const totalPages = Math.ceil(totalRegistrations / limit);
    
    res.json({
      success: true,
      data: registrations,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalRegistrations,
        pages: totalPages
      },
      message: 'Registrations retrieved successfully'
    });
  } catch (error) {
    console.error('Error fetching registrations:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve registrations',
      code: 'REGISTRATIONS_FETCH_ERROR'
    });
  }
};

// Get registration by ID (Admin only)
export const getRegistrationById = async (req, res) => {
  try {
    const { id } = req.params;
    const registration = registrations.find(r => r.id === id);

    if (!registration) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found',
        code: 'REGISTRATION_NOT_FOUND'
      });
    }

    // Add event and user details
    const event = events.find(e => e.id === registration.eventId);
    const user = users.find(u => u.id === registration.userId);
    
    const registrationWithDetails = {
      ...registration,
      event: event ? { id: event.id, title: event.title } : null,
      user: user ? { id: user.id, name: `${user.firstName} ${user.lastName}`, email: user.email } : null
    };

    res.json({
      success: true,
      data: registrationWithDetails,
      message: 'Registration retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve registration',
      code: 'REGISTRATION_FETCH_ERROR'
    });
  }
};

// Create new registration (Public)
export const createRegistration = async (req, res) => {
  try {
    console.log('Registration request received:', { eventId: req.body.eventId, hasRegistrationData: !!req.body.registrationData });
    const { eventId, registrationData } = req.body;

    // Check if event exists
    console.log('Checking if event exists:', eventId);
    const event = await Event.findById(eventId);
    if (!event) {
      console.log('Event not found:', eventId);
      return res.status(404).json({
        success: false,
        error: 'Event not found',
        code: 'EVENT_NOT_FOUND'
      });
    }
    console.log('Event found:', event.title);

    // Check if event requires registration
    if (!event.requiresRegistration) {
      return res.status(400).json({
        success: false,
        error: 'This event does not require registration',
        code: 'REGISTRATION_NOT_REQUIRED'
      });
    }

    // Check if user already registered for this event
    console.log('Checking for existing registration with email:', registrationData.email);
    const existingRegistration = await Registration.findOne({ 
      event: eventId, 
      'registrationData.email': registrationData.email,
      isActive: true 
    });
    if (existingRegistration) {
      console.log('Duplicate registration found');
      return res.status(400).json({
        success: false,
        error: 'User already registered for this event',
        code: 'ALREADY_REGISTERED'
      });
    }
    console.log('No existing registration found, proceeding...');

    // Check if event is full
    const confirmedRegistrations = await Registration.countDocuments({ 
      event: eventId, 
      status: 'Confirmed', 
      isActive: true 
    });
    if (event.capacity && confirmedRegistrations >= event.capacity) {
      return res.status(400).json({
        success: false,
        error: 'Event is full',
        code: 'EVENT_FULL'
      });
    }

    // Create new registration
    console.log('Creating new registration...');
    const newRegistration = new Registration({
      event: eventId,
      user: req.user?.id || null, // Allow null for public registrations
      registrationData,
      status: 'Pending',
      paymentStatus: 'Pending',
      paymentAmount: event.registrationFee?.amount || 0,
      createdBy: req.user?.id || null
    });

    console.log('Saving registration to database...');
    await newRegistration.save();
    console.log('Registration saved successfully:', newRegistration._id);

    // Update event registration count
    await event.updateRegistrationCount();

    // Send admin notification about new registration
    try {
      await sendAdminRegistrationNotification(newRegistration._id);
      console.log('Admin notification sent successfully');
    } catch (emailError) {
      console.error('Failed to send admin notification:', emailError);
      // Don't fail the registration if email fails - this is expected if email is not configured
    }

    res.status(201).json({
      success: true,
      data: newRegistration,
      message: 'Registration created successfully'
    });
  } catch (error) {
    console.error('Create registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create registration',
      code: 'REGISTRATION_CREATE_ERROR'
    });
  }
};

// Update registration (Admin only)
export const updateRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found',
        code: 'REGISTRATION_NOT_FOUND'
      });
    }

    // Store old status for comparison
    const oldStatus = registration.status;

    // Update registration
    Object.assign(registration, updateData);
    registration.updatedBy = req.user?.id;
    await registration.save();

    // Update event registration count if status changed
    if (updateData.status) {
      const event = await Event.findById(registration.event);
      if (event) {
        await event.updateRegistrationCount();
      }
    }

    // Send email notification if status changed
    if (updateData.status && updateData.status !== oldStatus) {
      try {
        let notificationType = 'registration_updated';
        
        // Determine specific notification type based on status
        switch (updateData.status) {
          case 'Confirmed':
            notificationType = 'registration_confirmed';
            break;
          case 'Cancelled':
            notificationType = 'registration_cancelled';
            break;
          case 'Rejected':
            notificationType = 'registration_rejected';
            break;
          default:
            notificationType = 'registration_updated';
        }

        await sendRegistrationNotification(registration._id, notificationType, {
          cancellationReason: updateData.cancellationReason
        });
      } catch (emailError) {
        console.error('Failed to send registration notification:', emailError);
        // Don't fail the update if email fails
      }
    }

    res.json({
      success: true,
      data: registration,
      message: 'Registration updated successfully'
    });
  } catch (error) {
    console.error('Update registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update registration',
      code: 'REGISTRATION_UPDATE_ERROR'
    });
  }
};

// Update registration status (Admin only) - Used by frontend
export const updateRegistrationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, reason } = req.body;

    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found',
        code: 'REGISTRATION_NOT_FOUND'
      });
    }

    // Store old status for comparison
    const oldStatus = registration.status;

    // Update status
    registration.status = status;
    registration.updatedBy = req.user?.id;
    
    // Add reason if provided
    if (reason) {
      registration.cancellationReason = reason;
    }

    // Set confirmation/cancellation date
    if (status === 'Confirmed') {
      registration.confirmationDate = new Date();
    } else if (status === 'Cancelled' || status === 'Rejected') {
      registration.cancellationDate = new Date();
    }

    await registration.save();

    // Update event registration count
    const event = await Event.findById(registration.event);
    if (event) {
      await event.updateRegistrationCount();
    }

    // Send email notification if status changed
    if (status !== oldStatus) {
      try {
        let notificationType = 'registration_updated';
        
        // Determine specific notification type based on status
        switch (status) {
          case 'Confirmed':
            notificationType = 'registration_confirmed';
            break;
          case 'Cancelled':
            notificationType = 'registration_cancelled';
            break;
          case 'Rejected':
            notificationType = 'registration_rejected';
            break;
          default:
            notificationType = 'registration_updated';
        }

        await sendRegistrationNotification(registration._id, notificationType, {
          cancellationReason: reason
        });
      } catch (emailError) {
        console.error('Failed to send registration notification:', emailError);
        // Don't fail the update if email fails
      }
    }

    res.json({
      success: true,
      data: registration,
      message: `Registration ${status.toLowerCase()} successfully`
    });
  } catch (error) {
    console.error('Update registration status error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update registration status',
      code: 'REGISTRATION_STATUS_UPDATE_ERROR'
    });
  }
};

// Delete registration (Admin only)
export const deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    
    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found',
        code: 'REGISTRATION_NOT_FOUND'
      });
    }

    // Soft delete by setting isActive to false
    registration.isActive = false;
    registration.updatedBy = req.user?.id;
    await registration.save();

    // Update event registration count
    const event = await Event.findById(registration.event);
    if (event) {
      await event.updateRegistrationCount();
    }

    res.json({
      success: true,
      message: 'Registration deleted successfully'
    });
  } catch (error) {
    console.error('Delete registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete registration',
      code: 'REGISTRATION_DELETE_ERROR'
    });
  }
};

// Get registrations by event (Admin only)
export const getRegistrationsByEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { status } = req.query;

    // Check if event exists
    const event = events.find(e => e.id === eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        error: 'Event not found',
        code: 'EVENT_NOT_FOUND'
      });
    }

    let eventRegistrations = registrations.filter(r => r.eventId === eventId);
    
    // Filter by status if provided
    if (status) {
      eventRegistrations = eventRegistrations.filter(r => r.status === status);
    }

    // Add user details
    const registrationsWithUserDetails = eventRegistrations.map(reg => {
      const user = users.find(u => u.id === reg.userId);
      return {
        ...reg,
        user: user ? { id: user.id, name: `${user.firstName} ${user.lastName}`, email: user.email } : null
      };
    });

    res.json({
      success: true,
      data: {
        event: { id: event.id, title: event.title, maxParticipants: event.maxParticipants },
        registrations: registrationsWithUserDetails,
        count: registrationsWithUserDetails.length,
        approvedCount: eventRegistrations.filter(r => r.status === 'approved').length,
        pendingCount: eventRegistrations.filter(r => r.status === 'pending').length,
        rejectedCount: eventRegistrations.filter(r => r.status === 'rejected').length
      },
      message: 'Event registrations retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve event registrations',
      code: 'EVENT_REGISTRATIONS_FETCH_ERROR'
    });
  }
};

// Get user registrations (Public - for authenticated users)
export const getUserRegistrations = async (req, res) => {
  try {
    const { userId } = req.params;

    const userRegistrations = registrations.filter(r => r.userId === userId);

    // Add event details
    const registrationsWithEventDetails = userRegistrations.map(reg => {
      const event = events.find(e => e.id === reg.eventId);
      return {
        ...reg,
        event: event ? { id: event.id, title: event.title } : null
      };
    });

    res.json({
      success: true,
      data: registrationsWithEventDetails,
      message: 'User registrations retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve user registrations',
      code: 'USER_REGISTRATIONS_FETCH_ERROR'
    });
  }
};

// Approve registration (Admin only)
export const approveRegistration = async (req, res) => {
  try {
    const { id } = req.params;

    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found',
        code: 'REGISTRATION_NOT_FOUND'
      });
    }

    // Check if event is full
    const event = await Event.findById(registration.event);
    if (event && event.capacity) {
      const confirmedRegistrations = await Registration.countDocuments({ 
        event: registration.event, 
        status: 'Confirmed', 
        isActive: true 
      });

      if (confirmedRegistrations >= event.capacity) {
        return res.status(400).json({
          success: false,
          error: 'Event is full',
          code: 'EVENT_FULL'
        });
      }
    }

    // Update status to Confirmed
    registration.status = 'Confirmed';
    registration.confirmationDate = new Date();
    registration.updatedBy = req.user?.id;
    await registration.save();

    // Update event registration count
    if (event) {
      await event.updateRegistrationCount();
    }

    // Send confirmation email
    try {
      await sendRegistrationNotification(id, 'registration_confirmed');
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
      // Don't fail the approval if email fails
    }

    res.json({
      success: true,
      data: registration,
      message: 'Registration approved successfully'
    });
  } catch (error) {
    console.error('Approve registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to approve registration',
      code: 'REGISTRATION_APPROVE_ERROR'
    });
  }
};

// Reject registration (Admin only)
export const rejectRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        error: 'Registration not found',
        code: 'REGISTRATION_NOT_FOUND'
      });
    }

    // Update status to Rejected
    registration.status = 'Rejected';
    registration.cancellationDate = new Date();
    registration.cancellationReason = reason;
    registration.updatedBy = req.user?.id;
    await registration.save();

    // Update event registration count
    const event = await Event.findById(registration.event);
    if (event) {
      await event.updateRegistrationCount();
    }

    // Send rejection email
    try {
      await sendRegistrationNotification(id, 'registration_rejected', {
        cancellationReason: reason
      });
    } catch (emailError) {
      console.error('Failed to send rejection email:', emailError);
      // Don't fail the rejection if email fails
    }

    res.json({
      success: true,
      data: registration,
      message: 'Registration rejected successfully'
    });
  } catch (error) {
    console.error('Reject registration error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to reject registration',
      code: 'REGISTRATION_REJECT_ERROR'
    });
  }
};

// Get registration statistics (Admin only)
export const getRegistrationStats = async (req, res) => {
  try {
    const totalRegistrations = registrations.length;
    const approvedRegistrations = registrations.filter(r => r.status === 'approved').length;
    const pendingRegistrations = registrations.filter(r => r.status === 'pending').length;
    const rejectedRegistrations = registrations.filter(r => r.status === 'rejected').length;

    // Event-wise statistics
    const eventStats = events.map(event => {
      const eventRegistrations = registrations.filter(r => r.eventId === event.id);
      const approved = eventRegistrations.filter(r => r.status === 'approved').length;
      const pending = eventRegistrations.filter(r => r.status === 'pending').length;
      const rejected = eventRegistrations.filter(r => r.status === 'rejected').length;
      
      return {
        eventId: event.id,
        eventTitle: event.title,
        total: eventRegistrations.length,
        approved,
        pending,
        rejected,
        maxParticipants: event.maxParticipants,
        availableSpots: event.maxParticipants - approved
      };
    });

    // Recent registrations (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const recentRegistrations = registrations.filter(r => 
      new Date(r.createdAt) > sevenDaysAgo
    ).length;

    res.json({
      success: true,
      data: {
        overview: {
          total: totalRegistrations,
          approved: approvedRegistrations,
          pending: pendingRegistrations,
          rejected: rejectedRegistrations
        },
        eventStats,
        recentActivity: {
          last7Days: recentRegistrations
        }
      },
      message: 'Registration statistics retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve registration statistics',
      code: 'STATS_FETCH_ERROR'
    });
  }
};
