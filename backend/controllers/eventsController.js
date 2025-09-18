import Event from '../models/Event.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';
import multer from 'multer';
import { notifyAdmins } from '../config/mailer.js';
import { createNotification } from './notificationsController.js';

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Middleware for handling multiple image uploads
export const uploadEventImages = upload.array('images', 5); // Max 5 images

// Get all events
export const getAllEvents = async (req, res) => {
  try {
    const { page = 1, limit = 20, eventType, location, upcoming, featured } = req.query;
    
    const query = { isActive: true, status: 'Published' };
    
    if (eventType) query.eventType = eventType;
    if (location) query['location.city'] = new RegExp(location, 'i');
    if (upcoming === 'true') {
      query.startDate = { $gte: new Date() };
    }
    if (featured === 'true') {
      query.isFeatured = true;
    }
    
    const events = await Event.find(query)
      .populate('createdBy', 'name email')
      .sort({ startDate: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Event.countDocuments(query);

    console.log('Events query:', query);
    console.log('Events found:', events.length);
    console.log('Events data:', events);

    res.json({
      success: true,
      data: events,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch events',
      error: error.message
    });
  }
};

// Get event by ID
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Increment views
    await event.incrementViews();

    res.json({
      success: true,
      data: event
    });
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch event',
      error: error.message
    });
  }
};

// Get upcoming events (filter out past events)
export const getUpcomingEvents = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const events = await Event.find({
      startDate: { $gte: new Date() },
      isActive: true,
      status: 'Published'
    })
      .populate('createdBy', 'name email')
      .sort({ startDate: 1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: events,
      message: events.length === 0 ? 'No upcoming events' : `${events.length} upcoming events found`
    });
  } catch (error) {
    console.error('Get upcoming events error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch upcoming events',
      error: error.message
    });
  }
};

// Get featured events
export const getFeaturedEvents = async (req, res) => {
  try {
    const events = await Event.findFeatured()
      .populate('createdBy', 'name email');

    res.json({
      success: true,
      data: events
    });
  } catch (error) {
    console.error('Get featured events error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured events',
      error: error.message
    });
  }
};

// Get events by type
export const getEventsByType = async (req, res) => {
  try {
    const { type } = req.params;
    const { limit = 10 } = req.query;
    
    const events = await Event.findByType(type)
      .populate('createdBy', 'name email')
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: events
    });
  } catch (error) {
    console.error('Get events by type error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch events by type',
      error: error.message
    });
  }
};

// Create event
export const createEvent = async (req, res) => {
  try {
    // Debug: Log what we're receiving
    console.log('Received body:', req.body);
    console.log('Received files:', req.files);
    console.log('Content-Type:', req.get('Content-Type'));
    console.log('Raw body keys:', Object.keys(req.body || {}));
    
    // Parse nested objects from FormData (now handled by middleware)
    const eventData = {
      title: req.body.title,
      description: req.body.description,
      shortDescription: req.body.shortDescription,
      eventType: req.body.eventType,
      startDate: req.body.startDate,
      endDate: req.body.endDate,
      startTime: req.body.startTime,
      endTime: req.body.endTime,
      location: req.body.location || {},
      organizer: req.body.organizer || {},
      requiresRegistration: req.body.requiresRegistration === 'true',
      capacity: req.body.capacity,
      registrationFee: req.body.registrationFee || { amount: 0, currency: 'RWF' },
      targetAudience: req.body.targetAudience,
      isOnline: req.body.isOnline === 'true',
      onlineLink: req.body.onlineLink,
      isFeatured: req.body.isFeatured === 'true',
      status: req.body.status,
      createdBy: req.user.id,
      images: []
    };

    // Upload images to Cloudinary if any
    if (req.files && req.files.length > 0) {
      try {
        const uploadedImages = await Promise.all(
          req.files.map(async (file, index) => {
            const result = await uploadToCloudinary(file.buffer, 'ay-rwanda/events', {
              width: 800,
              height: 600,
              crop: 'fill',
              quality: 'auto'
            });
            return {
              url: result.secure_url,
              publicId: result.public_id,
              isMain: index === 0 // First image is main
            };
          })
        );
        eventData.images = uploadedImages;
      } catch (uploadError) {
        console.error('Image upload error:', uploadError);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload images',
          error: uploadError.message
        });
      }
    }

    const event = new Event(eventData);
    await event.save();

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event
    });

    // Email notify admin
    try {
      await notifyAdmins(
        `New Event: ${event.title}`,
        `<h2>New Event Created</h2>
         <p><strong>Title:</strong> ${event.title}</p>
         <p><strong>Dates:</strong> ${event.startDate} - ${event.endDate}</p>`
      );
    } catch (e) {
      console.error('Failed to send event notification email:', e.message);
    }

    // In-app notification
    try {
      await createNotification({
        title: 'Event Created',
        message: `"${event.title}" event was created`,
        type: 'info',
        category: 'events',
        priority: 'normal'
      });
    } catch (e) {
      console.error('Failed to create event notification:', e.message);
    }
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create event',
      error: error.message
    });
  }
};

// Update event
export const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Handle image uploads if provided
    if (req.files && req.files.length > 0) {
      try {
        const uploadedImages = await Promise.all(
          req.files.map(async (file) => {
            const result = await uploadToCloudinary(file.buffer, 'ay-rwanda/events', {
              width: 800,
              height: 600,
              crop: 'fill',
              quality: 'auto'
            });
            return {
              url: result.secure_url,
              publicId: result.public_id,
              isMain: false
            };
          })
        );
        
        // Add new images to existing ones
        event.images = [...(event.images || []), ...uploadedImages];
      } catch (uploadError) {
        console.error('Image upload error:', uploadError);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload images',
          error: uploadError.message
        });
      }
    }

    // Update other fields
    const { images, ...updateData } = req.body;
    Object.assign(event, updateData);
    event.updatedBy = req.user.id;
    await event.save();

    res.json({
      success: true,
      message: 'Event updated successfully',
      data: event
    });
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update event',
      error: error.message
    });
  }
};

// Delete event
export const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    // Delete images from Cloudinary
    if (event.images && event.images.length > 0) {
      for (const image of event.images) {
        if (image.publicId) {
          try {
            await deleteFromCloudinary(image.publicId);
          } catch (deleteError) {
            console.error('Error deleting image from Cloudinary:', deleteError);
          }
        }
      }
    }

    // Delete documents from Cloudinary
    if (event.documents && event.documents.length > 0) {
      for (const document of event.documents) {
        if (document.publicId) {
          try {
            await deleteFromCloudinary(document.publicId);
          } catch (deleteError) {
            console.error('Error deleting document from Cloudinary:', deleteError);
          }
        }
      }
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Event deleted successfully'
    });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete event',
      error: error.message
    });
  }
};

// Update event registration count
export const updateEventRegistrationCount = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found'
      });
    }

    await event.updateRegistrationCount();

    res.json({
      success: true,
      message: 'Event registration count updated successfully',
      data: { registeredCount: event.registeredCount }
    });
  } catch (error) {
    console.error('Update event registration count error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update event registration count',
      error: error.message
    });
  }
};