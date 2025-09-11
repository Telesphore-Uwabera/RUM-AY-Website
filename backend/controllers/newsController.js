import News from '../models/News.js';
import multer from 'multer';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';
import { createNotification } from './notificationsController.js';
import { notifyAdmins } from '../config/mailer.js';

const storage = multer.memoryStorage();
export const uploadNewsImages = multer({ storage }).fields([
  { name: 'coverImage', maxCount: 1 },
  { name: 'images', maxCount: 5 }
]);

// Get latest news (limit to 3)
export const getLatestNews = async (req, res) => {
  try {
    const { limit = 3 } = req.query;
    
    const news = await News.findLatest(parseInt(limit))
      .populate('createdBy', 'name email');

    res.json({
      success: true,
      data: news
    });
  } catch (error) {
    console.error('Get latest news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch latest news',
      error: error.message
    });
  }
};

// Get all news
export const getAllNews = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, priority } = req.query;
    
    const query = { isActive: true };
    
    if (category) query.category = category;
    if (priority) query.priority = priority;
    
    const news = await News.find(query)
      .populate('createdBy', 'name email')
      .sort({ publishDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await News.countDocuments(query);

    res.json({
      success: true,
      data: news,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch news',
      error: error.message
    });
  }
};

// Get news by ID
export const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found'
      });
    }

    // Increment views
    await news.incrementViews();

    res.json({
      success: true,
      data: news
    });
  } catch (error) {
    console.error('Get news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch news',
      error: error.message
    });
  }
};

// Create news
export const createNews = async (req, res) => {
  try {
    // Handle FormData or JSON data
    let newsData = { ...req.body };
    
    // If tags is a string, convert to array
    if (typeof newsData.tags === 'string' && newsData.tags) {
      try {
        // Try to parse if it's a JSON string
        newsData.tags = JSON.parse(newsData.tags);
      } catch (e) {
        // If not JSON, split by comma
        newsData.tags = newsData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      }
    }
    
    // If author is a string, convert to object
    if (typeof newsData.author === 'string' && newsData.author) {
      try {
        // Try to parse if it's a JSON string
        newsData.author = JSON.parse(newsData.author);
      } catch (e) {
        // If not JSON, treat as name
        newsData.author = { name: newsData.author };
      }
    }
    
    // Add createdBy
    newsData.createdBy = req.user.id;

    // Upload coverImage if provided
    if (req.files && req.files.coverImage && req.files.coverImage[0]) {
      const file = req.files.coverImage[0];
      const result = await uploadToCloudinary(file.buffer, 'ay-rwanda/news', {
        width: 1200,
        height: 675,
        crop: 'fill',
        quality: 'auto'
      });
      newsData.images = [{
        url: result.secure_url,
        publicId: result.public_id,
        isMain: true
      }];
    }

    // Upload gallery images if provided
    if (req.files && req.files.images && req.files.images.length > 0) {
      const uploads = await Promise.all(
        req.files.images.map(async (file) => {
          const result = await uploadToCloudinary(file.buffer, 'ay-rwanda/news', {
            width: 1200,
            height: 675,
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
      
      // If we already have a cover image, add gallery images to it
      if (newsData.images && newsData.images.length > 0) {
        newsData.images = [...newsData.images, ...uploads];
      } else {
        newsData.images = uploads;
      }
    }

    const news = new News(newsData);
    await news.save();

    res.status(201).json({
      success: true,
      message: 'News created successfully',
      data: news
    });

    try {
      await createNotification({
        title: 'News Published',
        message: `"${news.title}" news post was published`,
        type: 'info',
        category: 'news',
        priority: 'normal'
      });
      await notifyAdmins(`New News: ${news.title}`, `<h2>New News Published</h2><p><strong>Title:</strong> ${news.title}</p>`);
    } catch (e) {
      console.error('Failed to create news notifications:', e.message);
    }
  } catch (error) {
    console.error('Create news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create news',
      error: error.message
    });
  }
};

// Update news
export const updateNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found'
      });
    }

    // Handle FormData or JSON data
    let updateData = { ...req.body };
    
    // If tags is a string, convert to array
    if (typeof updateData.tags === 'string' && updateData.tags) {
      try {
        // Try to parse if it's a JSON string
        updateData.tags = JSON.parse(updateData.tags);
      } catch (e) {
        // If not JSON, split by comma
        updateData.tags = updateData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      }
    }
    
    // If author is a string, convert to object
    if (typeof updateData.author === 'string' && updateData.author) {
      try {
        // Try to parse if it's a JSON string
        updateData.author = JSON.parse(updateData.author);
      } catch (e) {
        // If not JSON, treat as name
        updateData.author = { name: updateData.author };
      }
    }
    
    // Add updatedBy
    updateData.updatedBy = req.user.id;

    // Upload new coverImage if provided
    if (req.files && req.files.coverImage && req.files.coverImage[0]) {
      const file = req.files.coverImage[0];
      const result = await uploadToCloudinary(file.buffer, 'ay-rwanda/news', {
        width: 1200,
        height: 675,
        crop: 'fill',
        quality: 'auto'
      });
      
      // Delete old cover image if exists
      if (news.images && news.images.length > 0) {
        const oldCover = news.images.find(img => img.isMain);
        if (oldCover && oldCover.publicId) {
          try {
            await deleteFromCloudinary(oldCover.publicId);
          } catch (deleteError) {
            console.error('Error deleting old cover image:', deleteError);
          }
        }
      }
      
      updateData.images = [{
        url: result.secure_url,
        publicId: result.public_id,
        isMain: true
      }];
    }

    // Upload any new gallery images
    if (req.files && req.files.images && req.files.images.length > 0) {
      const uploads = await Promise.all(
        req.files.images.map(async (file) => {
          const result = await uploadToCloudinary(file.buffer, 'ay-rwanda/news', {
            width: 1200,
            height: 675,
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
      
      // Keep existing images and add new ones
      const existingImages = news.images || [];
      updateData.images = [...existingImages, ...uploads];
    }

    Object.assign(news, updateData);
    await news.save();

    res.json({
      success: true,
      message: 'News updated successfully',
      data: news
    });
  } catch (error) {
    console.error('Update news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update news',
      error: error.message
    });
  }
};

// Delete news
export const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);

    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found'
      });
    }

    // Delete images from Cloudinary
    if (news.images && news.images.length > 0) {
      for (const image of news.images) {
        if (image.publicId) {
          try {
            await deleteFromCloudinary(image.publicId);
          } catch (deleteError) {
            console.error('Error deleting image from Cloudinary:', deleteError);
          }
        }
      }
    }

    await News.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'News deleted successfully'
    });
  } catch (error) {
    console.error('Delete news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete news',
      error: error.message
    });
  }
};

// Increment views
export const incrementViews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found'
      });
    }

    await news.incrementViews();

    res.json({
      success: true,
      message: 'Views incremented successfully',
      data: { views: news.views }
    });
  } catch (error) {
    console.error('Increment views error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to increment views',
      error: error.message
    });
  }
};

// Like news
export const likeNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found'
      });
    }

    await news.like();

    res.json({
      success: true,
      message: 'News liked successfully',
      data: { likes: news.likes }
    });
  } catch (error) {
    console.error('Like news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to like news',
      error: error.message
    });
  }
};

// Share news
export const shareNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    
    if (!news) {
      return res.status(404).json({
        success: false,
        message: 'News not found'
      });
    }

    await news.share();

    res.json({
      success: true,
      message: 'News shared successfully',
      data: { shares: news.shares }
    });
  } catch (error) {
    console.error('Share news error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to share news',
      error: error.message
    });
  }
};
