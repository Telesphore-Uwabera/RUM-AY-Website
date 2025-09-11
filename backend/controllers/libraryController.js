import Book from '../models/Book.js';
import { uploadToCloudinary, deleteFromCloudinary, getOptimizedImageUrl } from '../config/cloudinary.js';
import { notifyAdmins } from '../config/mailer.js';
import { createNotification } from './notificationsController.js';

// Get all books
export const getAllBooks = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      category, 
      language, 
      featured, 
      search 
    } = req.query;

    // Build query
    const query = { isActive: true };
    
    if (category) query.category = category;
    if (language) query.language = language;
    if (featured === 'true') query.featured = true;
    
    if (search) {
      query.$text = { $search: search };
    }

    // Calculate pagination
    const skip = (page - 1) * limit;
    
    // Execute query
    const books = await Book.find(query)
      .populate('uploadedBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Book.countDocuments(query);

    res.json({
      success: true,
      data: books,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get all books error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch books',
      error: error.message 
    });
  }
};

// Get book by ID
export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const book = await Book.findById(id)
      .populate('uploadedBy', 'name email');
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Increment views
    await book.incrementViews();

    res.json({
      success: true,
      data: book
    });
  } catch (error) {
    console.error('Get book by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch book',
      error: error.message
    });
  }
};

// Upload new book
export const uploadBook = async (req, res) => {
  try {
    const { title, author, description, category, language, pages, isbn, publishedYear, tags } = req.body;
    
    // Check if files are uploaded
    if (!req.files || (!req.files.bookFile && !req.files.coverImage)) {
      return res.status(400).json({
        success: false,
        message: 'Book file is required'
      });
    }

    let bookFileData = null;
    let coverImageData = null;

    // Upload book file
    if (req.files.bookFile) {
      const bookFile = req.files.bookFile[0];
      bookFileData = await uploadToCloudinary(bookFile.buffer, 'ay-rwanda/books');
    }

    // Upload cover image (optional)
    if (req.files.coverImage) {
      const coverImage = req.files.coverImage[0];
      coverImageData = await uploadToCloudinary(coverImage.buffer, 'ay-rwanda/covers');
    }

    // Determine file format from the original file
    const getFileFormat = (file) => {
      if (file.mimetype === 'application/pdf') return 'pdf';
      if (file.mimetype === 'application/epub+zip') return 'epub';
      if (file.mimetype === 'application/msword') return 'doc';
      if (file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') return 'docx';
      if (file.mimetype === 'text/plain') return 'txt';
      if (file.mimetype === 'application/rtf') return 'rtf';
      // Try to get format from filename extension as fallback
      const extension = file.originalname.split('.').pop().toLowerCase();
      if (['pdf', 'epub', 'doc', 'docx', 'txt', 'rtf'].includes(extension)) {
        return extension;
      }
      return bookFileData.format || 'unknown';
    };

    // Create book document
    const bookData = {
      title,
      author,
      description,
      category,
      language,
      pages: pages ? parseInt(pages) : undefined,
      isbn,
      publishedYear: publishedYear ? parseInt(publishedYear) : undefined,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      fileUrl: bookFileData.secure_url,
      filePublicId: bookFileData.public_id,
      fileFormat: getFileFormat(req.files.bookFile[0]),
      fileSize: bookFileData.bytes,
      coverImageUrl: coverImageData ? coverImageData.secure_url : null,
      coverImagePublicId: coverImageData ? coverImageData.public_id : null,
      uploadedBy: req.user.id // Assuming user is authenticated
    };

    const book = new Book(bookData);
    await book.save();

    res.status(201).json({
      success: true,
      message: 'Book uploaded successfully',
      data: book
    });

    try {
      await notifyAdmins(
        `New Book: ${book.title}`,
        `<h2>New Library Book</h2>
         <p><strong>Title:</strong> ${book.title}</p>
         <p><strong>Author:</strong> ${book.author}</p>`
      );
    } catch (e) {
      console.error('Failed to send book email:', e.message);
    }

    try {
      await createNotification({
        title: 'Book Uploaded',
        message: `"${book.title}" was added to the library`,
        type: 'success',
        category: 'library',
        priority: 'normal'
      });
    } catch (e) {
      console.error('Failed to create book notification:', e.message);
    }
  } catch (error) {
    console.error('Upload book error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload book',
      error: error.message
    });
  }
};

// Update book
export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if book exists
    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Handle file updates
    if (req.files) {
      // Update book file
      if (req.files.bookFile) {
        // Delete old file
        if (book.filePublicId) {
          await deleteFromCloudinary(book.filePublicId);
        }
        
        // Upload new file
        const bookFile = req.files.bookFile[0];
        const bookFileData = await uploadToCloudinary(bookFile.buffer, 'ay-rwanda/books');
        
        updateData.fileUrl = bookFileData.secure_url;
        updateData.filePublicId = bookFileData.public_id;
        updateData.fileFormat = bookFileData.format;
        updateData.fileSize = bookFileData.bytes;
      }

      // Update cover image
      if (req.files.coverImage) {
        // Delete old cover
        if (book.coverImagePublicId) {
          await deleteFromCloudinary(book.coverImagePublicId);
        }
        
        // Upload new cover
        const coverImage = req.files.coverImage[0];
        const coverImageData = await uploadToCloudinary(coverImage.buffer, 'ay-rwanda/covers');
        
        updateData.coverImageUrl = coverImageData.secure_url;
        updateData.coverImagePublicId = coverImageData.public_id;
      }
    }

    // Update book
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('uploadedBy', 'name email');

    res.json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
  } catch (error) {
    console.error('Update book error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update book',
      error: error.message
    });
  }
};

// Delete book
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Delete files from Cloudinary
    if (book.filePublicId) {
      await deleteFromCloudinary(book.filePublicId);
    }
    if (book.coverImagePublicId) {
      await deleteFromCloudinary(book.coverImagePublicId);
    }

    // Delete from database
    await Book.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Book deleted successfully'
    });
  } catch (error) {
    console.error('Delete book error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete book',
      error: error.message
    });
  }
};

// Download book (increment view count)
export const downloadBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Increment download count
    await book.incrementDownloads();

    // Generate download URL with attachment flag to force download
    const downloadUrl = `${book.fileUrl}?flags=attachment`;

    res.json({
      success: true,
      message: 'Book ready for download',
      downloadUrl: downloadUrl,
      data: {
        title: book.title,
        author: book.author,
        downloads: book.downloads
      }
    });
  } catch (error) {
    console.error('Download book error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to prepare book for download',
      error: error.message
    });
  }
};

// Get featured books
export const getFeaturedBooks = async (req, res) => {
  try {
    const books = await Book.findFeatured()
      .populate('uploadedBy', 'name email')
      .limit(6);

    res.json({
      success: true,
      data: books
    });
  } catch (error) {
    console.error('Get featured books error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured books',
      error: error.message
    });
  }
};

// Get books by category
export const getBooksByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;
    
    const books = await Book.findByCategory(category)
      .populate('uploadedBy', 'name email')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Book.countDocuments({ category, isActive: true });

    res.json({
      success: true,
      data: books,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get books by category error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch books by category',
      error: error.message
    });
  }
};