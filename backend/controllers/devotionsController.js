import Devotion from '../models/Devotion.js';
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

// Middleware for handling single image upload
export const uploadDevotionImage = upload.single('image');

// Get all devotions
export const getAllDevotions = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, targetAudience, date } = req.query;
    
    const query = { isActive: true, isPublished: true };
    
    if (category) query.category = category;
    if (targetAudience) query.targetAudience = targetAudience;
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.date = { $gte: startDate, $lt: endDate };
    }
    
    const devotions = await Devotion.find(query)
      .populate('createdBy', 'name email')
      .sort({ date: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Devotion.countDocuments(query);

    res.json({
      success: true,
      data: devotions,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get devotions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch devotions',
      error: error.message
    });
  }
};

// Get devotion by ID
export const getDevotionById = async (req, res) => {
  try {
    const devotion = await Devotion.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!devotion) {
      return res.status(404).json({
        success: false,
        message: 'Devotion not found'
      });
    }

    // Increment views
    await devotion.incrementViews();

    res.json({
      success: true,
      data: devotion
    });
  } catch (error) {
    console.error('Get devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch devotion',
      error: error.message
    });
  }
};

// Get today's devotion
export const getTodaysDevotion = async (req, res) => {
  try {
    let devotion = await Devotion.findTodaysDevotion();

    // If no devotion for today, get the most recent published devotion
    if (!devotion) {
      devotion = await Devotion.findOne({ isActive: true, isPublished: true })
        .sort({ date: -1 });
    }

    if (!devotion) {
      return res.status(404).json({
        success: false,
        message: 'No devotion available'
      });
    }

    res.json({
      success: true,
      data: devotion
    });
  } catch (error) {
    console.error('Get today\'s devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch today\'s devotion',
      error: error.message
    });
  }
};

// Get featured devotions
export const getFeaturedDevotions = async (req, res) => {
  try {
    const devotions = await Devotion.findFeatured()
      .populate('createdBy', 'name email')
      .limit(5);

    res.json({
      success: true,
      data: devotions
    });
  } catch (error) {
    console.error('Get featured devotions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured devotions',
      error: error.message
    });
  }
};

// Create devotion (limit to 3, replace oldest)
export const createDevotion = async (req, res) => {
  try {
    // Debug: Log what we're receiving
    console.log('Received devotion body:', req.body);
    console.log('Received devotion file:', req.file);
    
    const devotionData = {
      title: req.body.title,
      theme: req.body.theme,
      scripture: req.body.scripture || {},
      author: req.body.author || {},
      content: req.body.content,
      prayer: req.body.prayer,
      date: req.body.date || new Date(),
      category: req.body.category || 'Prayer',
      targetAudience: req.body.targetAudience || 'All',
      tags: Array.isArray(req.body.tags) ? req.body.tags : (req.body.tags ? req.body.tags.split(',').map(tag => tag.trim()) : []),
      isPublished: req.body.isPublished === 'true',
      isFeatured: req.body.isFeatured === 'true',
      createdBy: req.user.id,
      image: null
    };

    // Upload image to Cloudinary if provided
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer, 'ay-rwanda/devotions', {
          width: 800,
          height: 600,
          crop: 'fill',
          quality: 'auto'
        });
        
        devotionData.images = [{
          url: result.secure_url,
          publicId: result.public_id,
          isMain: true
        }];
      } catch (uploadError) {
        console.error('Image upload error:', uploadError);
        return res.status(500).json({
          success: false,
          message: 'Failed to upload image',
          error: uploadError.message
        });
      }
    }

    // Check how many devotions exist
    const existingDevotionsCount = await Devotion.countDocuments({ isActive: true });
    
    if (existingDevotionsCount >= 3) {
      // Find and remove the oldest devotion
      const oldestDevotion = await Devotion.findOne({ isActive: true })
        .sort({ createdAt: 1 });
      
      if (oldestDevotion) {
        await Devotion.findByIdAndDelete(oldestDevotion._id);
      }
    }

    const devotion = new Devotion(devotionData);
    await devotion.save();

    res.status(201).json({
      success: true,
      message: 'Devotion created successfully',
      data: devotion
    });

    // Email notify admin
    try {
      await notifyAdmins(
        `New Devotion: ${devotion.title}`,
        `<h2>New Devotion</h2>
         <p><strong>Title:</strong> ${devotion.title}</p>
         <p><strong>Date:</strong> ${devotion.date || devotion.createdAt}</p>`
      );
    } catch (e) {
      console.error('Failed to send devotion email:', e.message);
    }

    try {
      await createNotification({
        title: 'Devotion Created',
        message: `"${devotion.title}" devotion was published`,
        type: 'success',
        category: 'devotions',
        priority: 'normal'
      });
    } catch (e) {
      console.error('Failed to create devotion notification:', e.message);
    }
  } catch (error) {
    console.error('Create devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create devotion',
      error: error.message
    });
  }
};

// Update devotion
export const updateDevotion = async (req, res) => {
  try {
    const devotion = await Devotion.findById(req.params.id);

    if (!devotion) {
      return res.status(404).json({
        success: false,
        message: 'Devotion not found'
      });
    }

    Object.assign(devotion, req.body);
    devotion.updatedBy = req.user.id;
    await devotion.save();

    res.json({
      success: true,
      message: 'Devotion updated successfully',
      data: devotion
    });
  } catch (error) {
    console.error('Update devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update devotion',
      error: error.message
    });
  }
};

// Delete devotion
export const deleteDevotion = async (req, res) => {
  try {
    const devotion = await Devotion.findById(req.params.id);

    if (!devotion) {
      return res.status(404).json({
        success: false,
        message: 'Devotion not found'
      });
    }

    // Delete images from Cloudinary
    if (devotion.images && devotion.images.length > 0) {
      for (const image of devotion.images) {
        if (image.publicId) {
          try {
            await deleteFromCloudinary(image.publicId);
          } catch (deleteError) {
            console.error('Error deleting image from Cloudinary:', deleteError);
          }
        }
      }
    }

    await Devotion.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Devotion deleted successfully'
    });
  } catch (error) {
    console.error('Delete devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete devotion',
      error: error.message
    });
  }
};

// Publish devotion
export const publishDevotion = async (req, res) => {
  try {
    const devotion = await Devotion.findById(req.params.id);

    if (!devotion) {
      return res.status(404).json({
        success: false,
        message: 'Devotion not found'
      });
    }

    await devotion.publish();

    res.json({
      success: true,
      message: 'Devotion published successfully',
      data: devotion
    });
  } catch (error) {
    console.error('Publish devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to publish devotion',
      error: error.message
    });
  }
};

// Like devotion
export const likeDevotion = async (req, res) => {
  try {
    const devotion = await Devotion.findById(req.params.id);

    if (!devotion) {
      return res.status(404).json({
        success: false,
        message: 'Devotion not found'
      });
    }

    await devotion.like();

    res.json({
      success: true,
      message: 'Devotion liked successfully',
      data: { likes: devotion.likes }
    });
  } catch (error) {
    console.error('Like devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to like devotion',
      error: error.message
    });
  }
};

// Share devotion
export const shareDevotion = async (req, res) => {
  try {
    const devotion = await Devotion.findById(req.params.id);

    if (!devotion) {
      return res.status(404).json({
        success: false,
        message: 'Devotion not found'
      });
    }

    await devotion.share();

    res.json({
      success: true,
      message: 'Devotion shared successfully',
      data: { shares: devotion.shares }
    });
  } catch (error) {
    console.error('Share devotion error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to share devotion',
      error: error.message
    });
  }
};