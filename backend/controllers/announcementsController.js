import Announcement from '../models/Announcement.js';
import { notifyAdmins } from '../config/mailer.js';
import { createNotification } from './notificationsController.js';

// Get all announcements (limit to 4 for frontend)
export const getAllAnnouncements = async (req, res) => {
  try {
    const { page = 1, limit = 4, type, priority, targetAudience } = req.query;
    
    const query = { isActive: true };
    
    if (type) query.type = type;
    if (priority) query.priority = priority;
    if (targetAudience) query.targetAudience = targetAudience;
    
    const announcements = await Announcement.find(query)
      .populate('createdBy', 'name email')
      .sort({ publishDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Announcement.countDocuments(query);

    res.json({
      success: true,
      data: announcements,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get announcements error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch announcements',
      error: error.message
    });
  }
};

// Get announcement by ID
export const getAnnouncementById = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('relatedEvent', 'title startDate');

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }

    // Increment views
    await announcement.incrementViews();

    res.json({
      success: true,
      data: announcement
    });
  } catch (error) {
    console.error('Get announcement error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch announcement',
      error: error.message
    });
  }
};

// Get featured announcements
export const getFeaturedAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.findFeatured()
      .populate('createdBy', 'name email')
      .limit(5);

    res.json({
      success: true,
      data: announcements
    });
  } catch (error) {
    console.error('Get featured announcements error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured announcements',
      error: error.message
    });
  }
};

// Create announcement
export const createAnnouncement = async (req, res) => {
  try {
    const announcementData = {
      ...req.body,
      createdBy: req.user.id
    };

    const announcement = new Announcement(announcementData);
    await announcement.save();

    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      data: announcement
    });

    // Email notify admin
    try {
      await notifyAdmins(
        `New Announcement: ${announcement.title}`,
        `<h2>New Announcement</h2>
         <p><strong>Title:</strong> ${announcement.title}</p>
         <p><strong>Publish Date:</strong> ${announcement.publishDate || ''}</p>`
      );
    } catch (e) {
      console.error('Failed to send announcement email:', e.message);
    }

    try {
      await createNotification({
        title: 'Announcement Created',
        message: `"${announcement.title}" announcement was published`,
        type: 'info',
        category: 'announcements',
        priority: 'normal'
      });
    } catch (e) {
      console.error('Failed to create announcement notification:', e.message);
    }
  } catch (error) {
    console.error('Create announcement error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create announcement',
      error: error.message
    });
  }
};

// Update announcement
export const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }

    Object.assign(announcement, req.body);
    announcement.updatedBy = req.user.id;
    await announcement.save();

    res.json({
      success: true,
      message: 'Announcement updated successfully',
      data: announcement
    });
  } catch (error) {
    console.error('Update announcement error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update announcement',
      error: error.message
    });
  }
};

// Delete announcement
export const deleteAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }

    await Announcement.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Announcement deleted successfully'
    });
  } catch (error) {
    console.error('Delete announcement error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete announcement',
      error: error.message
    });
  }
};

// Like announcement
export const likeAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }

    await announcement.like();

    res.json({
      success: true,
      message: 'Announcement liked successfully',
      data: { likes: announcement.likes }
    });
  } catch (error) {
    console.error('Like announcement error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to like announcement',
      error: error.message
    });
  }
};

// Share announcement
export const shareAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);

    if (!announcement) {
      return res.status(404).json({
        success: false,
        message: 'Announcement not found'
      });
    }

    await announcement.share();

    res.json({
      success: true,
      message: 'Announcement shared successfully',
      data: { shares: announcement.shares }
    });
  } catch (error) {
    console.error('Share announcement error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to share announcement',
      error: error.message
    });
  }
};