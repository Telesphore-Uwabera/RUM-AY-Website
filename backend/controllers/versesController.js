import Verse from '../models/Verse.js';
import { notifyAdmins } from '../config/mailer.js';
import { createNotification } from './notificationsController.js';

// Get all verses
export const getAllVerses = async (req, res) => {
  try {
    const { page = 1, limit = 10, category, book, search } = req.query;
    
    const query = { isActive: true };
    
    if (category) query.category = category;
    if (book) query.book = book;
    if (search) {
      query.$or = [
        { text: { $regex: search, $options: 'i' } },
        { reference: { $regex: search, $options: 'i' } },
        { theme: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    const verses = await Verse.find(query)
      .populate('createdBy', 'name email')
      .sort({ book: 1, chapter: 1, verse: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Verse.countDocuments(query);

    res.json({
      success: true,
      data: verses,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get verses error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch verses',
      error: error.message
    });
  }
};

// Get verse by ID
export const getVerseById = async (req, res) => {
  try {
    const verse = await Verse.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!verse) {
      return res.status(404).json({
        success: false,
        message: 'Verse not found'
      });
    }

    // Increment views
    await verse.incrementViews();

    res.json({
      success: true,
      data: verse
    });
  } catch (error) {
    console.error('Get verse error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch verse',
      error: error.message
    });
  }
};

// Get daily verse
export const getDailyVerse = async (req, res) => {
  try {
    let verse = await Verse.findDailyVerse();

    // If no daily verse is set, get a random featured verse
    if (!verse) {
      verse = await Verse.findRandom();
    }

    // If still no verse, get the first featured verse
    if (!verse) {
      verse = await Verse.findOne({ isActive: true }).sort({ createdAt: -1 });
    }

    if (!verse) {
      return res.status(404).json({
        success: false,
        message: 'No verse available'
      });
    }

    res.json({
      success: true,
      data: verse
    });
  } catch (error) {
    console.error('Get daily verse error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch daily verse',
      error: error.message
    });
  }
};

// Get featured verses
export const getFeaturedVerses = async (req, res) => {
  try {
    const verses = await Verse.findFeatured()
      .populate('createdBy', 'name email')
      .limit(10);

    res.json({
      success: true,
      data: verses
    });
  } catch (error) {
    console.error('Get featured verses error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured verses',
      error: error.message
    });
  }
};

// Search verses
export const searchVerses = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }

    const verses = await Verse.searchVerses(q)
      .populate('createdBy', 'name email')
      .limit(20);

    res.json({
      success: true,
      data: verses
    });
  } catch (error) {
    console.error('Search verses error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search verses',
      error: error.message
    });
  }
};

// Create or update verse (replace existing)
export const createVerse = async (req, res) => {
  try {
    const verseData = {
      ...req.body,
      createdBy: req.user.id
    };

    // Check if a verse with the same reference already exists
    const existingVerse = await Verse.findOne({ reference: verseData.reference });
    
    if (existingVerse) {
      // Update existing verse
      Object.assign(existingVerse, verseData);
      existingVerse.updatedBy = req.user.id;
      await existingVerse.save();
      
      res.json({
        success: true,
        message: 'Verse updated successfully',
        data: existingVerse
      });
    } else {
      // Create new verse
      const verse = new Verse(verseData);
      await verse.save();
      
      res.status(201).json({
        success: true,
        message: 'Verse created successfully',
        data: verse
      });

      try {
        await notifyAdmins(
          `New Verse: ${verse.reference}`,
          `<h2>New Verse</h2>
           <p><strong>Reference:</strong> ${verse.reference}</p>
           <p>${(verse.text || '').substring(0, 200)}...</p>`
        );
      } catch (e) {
        console.error('Failed to send verse email:', e.message);
        // Don't fail the verse creation if email fails
      }

      try {
        await createNotification({
          title: 'Verse Added',
          message: `Verse ${verse.reference} was added`,
          type: 'info',
          category: 'general',
          priority: 'low'
        });
      } catch (e) {
        console.error('Failed to create verse notification:', e.message);
        // Don't fail the verse creation if notification fails
      }
    }
  } catch (error) {
    console.error('Create verse error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create verse',
      error: error.message
    });
  }
};

// Update verse
export const updateVerse = async (req, res) => {
  try {
    const verse = await Verse.findById(req.params.id);

    if (!verse) {
      return res.status(404).json({
        success: false,
        message: 'Verse not found'
      });
    }

    Object.assign(verse, req.body);
    verse.updatedBy = req.user.id;
    await verse.save();

    res.json({
      success: true,
      message: 'Verse updated successfully',
      data: verse
    });
  } catch (error) {
    console.error('Update verse error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update verse',
      error: error.message
    });
  }
};

// Delete verse
export const deleteVerse = async (req, res) => {
  try {
    const verse = await Verse.findById(req.params.id);

    if (!verse) {
      return res.status(404).json({
        success: false,
        message: 'Verse not found'
      });
    }

    await Verse.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Verse deleted successfully'
    });
  } catch (error) {
    console.error('Delete verse error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete verse',
      error: error.message
    });
  }
};

// Like verse
export const likeVerse = async (req, res) => {
  try {
    const verse = await Verse.findById(req.params.id);

    if (!verse) {
      return res.status(404).json({
        success: false,
        message: 'Verse not found'
      });
    }

    await verse.like();

    res.json({
      success: true,
      message: 'Verse liked successfully',
      data: { likes: verse.likes }
    });
  } catch (error) {
    console.error('Like verse error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to like verse',
      error: error.message
    });
  }
};

// Share verse
export const shareVerse = async (req, res) => {
  try {
    const verse = await Verse.findById(req.params.id);

    if (!verse) {
      return res.status(404).json({
        success: false,
        message: 'Verse not found'
      });
    }

    await verse.share();

    res.json({
      success: true,
      message: 'Verse shared successfully',
      data: { shares: verse.shares }
    });
  } catch (error) {
    console.error('Share verse error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to share verse',
      error: error.message
    });
  }
};