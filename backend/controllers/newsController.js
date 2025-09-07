import News from '../models/News.js';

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
      newsData.tags = newsData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
    }
    
    // If author is a string, convert to object
    if (typeof newsData.author === 'string' && newsData.author) {
      newsData.author = { name: newsData.author };
    }
    
    // Add createdBy
    newsData.createdBy = req.user.id;

    const news = new News(newsData);
    await news.save();

    res.status(201).json({
      success: true,
      message: 'News created successfully',
      data: news
    });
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
      updateData.tags = updateData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
    }
    
    // If author is a string, convert to object
    if (typeof updateData.author === 'string' && updateData.author) {
      updateData.author = { name: updateData.author };
    }
    
    // Add updatedBy
    updateData.updatedBy = req.user.id;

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
