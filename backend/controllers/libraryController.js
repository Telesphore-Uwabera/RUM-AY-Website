import Book from '../models/Book.js';
import { uploadToCloudinary, deleteFromCloudinary, getOptimizedImageUrl } from '../config/cloudinary.js';
import { notifyAdmins } from '../config/mailer.js';
import { createNotification } from './notificationsController.js';
import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to copy file to frontend assets and public directories
const copyToFrontendAssets = async (fileBuffer, filename, subfolder = 'books') => {
  try {
    // Check if we're running on Vercel (serverless environment)
    const isVercel = process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';
    
    if (isVercel) {
      // On Vercel, we can only write to /tmp directory
      console.log('☁️ Running on Vercel - using /tmp directory for file storage');
      const tmpPath = path.join('/tmp', subfolder);
      
      // Ensure tmp directory exists
      await fs.promises.mkdir(tmpPath, { recursive: true });
      
      // Save to tmp directory
      const tmpFilePath = path.join(tmpPath, filename);
      await fs.promises.writeFile(tmpFilePath, fileBuffer);
      
      // Verify the file was actually written
      const stats = await fs.promises.stat(tmpFilePath);
      if (stats.size !== fileBuffer.length) {
        throw new Error(`File size mismatch: expected ${fileBuffer.length}, got ${stats.size}`);
      }
      
      console.log(`✅ File saved to Vercel tmp: ${tmpFilePath} (${stats.size} bytes)`);
      
      // Return a path that indicates it's in tmp
      return `/tmp/${subfolder}/${filename}`;
    } else {
      // Local development - use the original logic
      console.log('🏠 Running locally - using backend public directory');
      
      // CRITICAL: Backend public directory is the primary location for serving files
      const backendBooksPath = path.join(__dirname, '..', 'public', subfolder);
      
      // Ensure backend directory exists (this is critical)
      await fs.promises.mkdir(backendBooksPath, { recursive: true });
      
      // Save to backend public directory (PRIMARY - this is what serves the files)
      const backendBooksFilePath = path.join(backendBooksPath, filename);
      await fs.promises.writeFile(backendBooksFilePath, fileBuffer);
      
      // Verify the file was actually written
      const stats = await fs.promises.stat(backendBooksFilePath);
      if (stats.size !== fileBuffer.length) {
        throw new Error(`File size mismatch: expected ${fileBuffer.length}, got ${stats.size}`);
      }
      
      console.log(`✅ File saved to backend public: ${backendBooksFilePath} (${stats.size} bytes)`);
      
      // Try to copy to other locations (non-critical)
      try {
        const frontendAssetsPath = path.join(__dirname, '..', '..', 'frontend', 'src', 'assets', subfolder);
        const adminAssetsPath = path.join(__dirname, '..', '..', 'admin-panel', 'src', 'assets', subfolder);
        const frontendPublicPath = path.join(__dirname, '..', '..', 'frontend', 'public', subfolder);
        const adminPublicPath = path.join(__dirname, '..', '..', 'admin-panel', 'public', subfolder);
        
        // Create directories
        await fs.promises.mkdir(frontendAssetsPath, { recursive: true });
        await fs.promises.mkdir(adminAssetsPath, { recursive: true });
        await fs.promises.mkdir(frontendPublicPath, { recursive: true });
        await fs.promises.mkdir(adminPublicPath, { recursive: true });
        
        // Copy to all locations
        await Promise.all([
          fs.promises.writeFile(path.join(frontendAssetsPath, filename), fileBuffer),
          fs.promises.writeFile(path.join(adminAssetsPath, filename), fileBuffer),
          fs.promises.writeFile(path.join(frontendPublicPath, filename), fileBuffer),
          fs.promises.writeFile(path.join(adminPublicPath, filename), fileBuffer)
        ]);
        
        console.log(`✅ File copied to all locations: ${filename}`);
      } catch (copyError) {
        console.warn('⚠️ Failed to copy to some locations (non-critical):', copyError.message);
        // Don't throw - the main file is saved
      }
      
      // Return the backend public path for serving
      return `/public/${subfolder}/${filename}`;
    }
  } catch (error) {
    console.error('❌ CRITICAL ERROR copying file:', error);
    throw new Error(`Failed to save file locally: ${error.message}`);
  }
};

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
      // Use regex search instead of text search due to MongoDB Atlas language limitations
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { author: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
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
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid book ID format'
      });
    }
    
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
    console.log('📚 Upload book request received');
    console.log('Request body:', req.body);
    console.log('Request files:', req.files);
    console.log('Request headers:', req.headers);
    console.log('User:', req.user ? req.user.email : 'No user');
    
    const { title, author, description, category, language, pages, isbn, publishedYear, tags } = req.body;
    
    // Validate required fields
    if (!title || !author || !description || !category || !language) {
      console.error('❌ Missing required fields:', { title, author, description, category, language });
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: title, author, description, category, and language are required'
      });
    }
    
    // Check if files are uploaded
    if (!req.files || !req.files.bookFile) {
      console.error('❌ No book file provided');
      return res.status(400).json({
        success: false,
        message: 'Book file is required'
      });
    }

    console.log('✅ Basic validation passed, processing files...');

    let bookFileData = null;
    let coverImageData = null;
    let localBookPath = null;
    let localCoverPath = null;

    // Process book file
    if (req.files.bookFile) {
      const bookFile = req.files.bookFile[0];
      console.log('📄 Processing book file:', {
        originalname: bookFile.originalname,
        mimetype: bookFile.mimetype,
        size: bookFile.size,
        fieldname: bookFile.fieldname
      });
      
      // Generate unique filename
      const fileExtension = bookFile.originalname.split('.').pop();
      const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExtension}`;
      
      console.log('📝 Generated filename:', uniqueFilename);
      
      // ALWAYS save local file first - this is critical for reliability
      try {
        localBookPath = await copyToFrontendAssets(bookFile.buffer, uniqueFilename, 'books');
        console.log('✅ Local file saved successfully:', localBookPath);
      } catch (error) {
        console.error('❌ CRITICAL: Failed to save local file:', error);
        // Don't continue without local file - this is required
        return res.status(500).json({
          success: false,
          message: 'Failed to save book file locally. Please try again.',
          error: error.message
        });
      }
      
      // Upload to Cloudinary (critical on Vercel, backup on local)
      try {
        console.log('☁️ Uploading to Cloudinary...');
        bookFileData = await uploadToCloudinary(bookFile.buffer, 'ay-rwanda/books');
        console.log('✅ Cloudinary uploaded:', bookFileData?.secure_url);
      } catch (error) {
        console.error('❌ Cloudinary upload failed:', error);
        
        // On Vercel, Cloudinary is critical for file access
        const isVercel = process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';
        if (isVercel) {
          return res.status(500).json({
            success: false,
            message: 'Failed to upload book to cloud storage. Please check your Cloudinary configuration.',
            error: error.message
          });
        } else {
          console.warn('⚠️ Cloudinary upload failed (non-critical on local):', error);
          // Continue without Cloudinary on local - local file is the primary source
        }
      }
    }

    // Process cover image (optional)
    if (req.files.coverImage) {
      const coverImage = req.files.coverImage[0];
      
      // Generate unique filename for cover
      const coverExtension = coverImage.originalname.split('.').pop();
      const uniqueCoverFilename = `cover-${Date.now()}-${Math.random().toString(36).substring(7)}.${coverExtension}`;
      
      try {
        // Save cover locally
        localCoverPath = await copyToFrontendAssets(coverImage.buffer, uniqueCoverFilename, 'books');
        console.log('✅ Cover image saved locally:', localCoverPath);
      } catch (error) {
        console.error('⚠️ Failed to save cover locally (non-critical):', error);
        // Continue without cover - not critical for functionality
      }
      
      try {
        // Upload to Cloudinary as backup
        console.log('☁️ Uploading cover to Cloudinary...');
        coverImageData = await uploadToCloudinary(coverImage.buffer, 'ay-rwanda/covers');
        console.log('✅ Cover uploaded to Cloudinary:', coverImageData?.secure_url);
      } catch (error) {
        console.error('⚠️ Cloudinary cover upload failed (non-critical):', error);
        // Continue without Cloudinary cover
      }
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
      return 'unknown';
    };

    // Ensure we have a local file - this is required for reliability
    if (!localBookPath) {
      return res.status(500).json({
        success: false,
        message: 'Failed to save book file locally. This is required for the system to work properly.'
      });
    }

    console.log('📝 Creating book document...');

    // Create book document
    const bookData = {
      title,
      author,
      description,
      category,
      language,
      pages: pages ? parseInt(pages) : undefined,
      isbn: isbn && isbn.trim() !== '' ? isbn.trim() : null,
      publishedYear: publishedYear ? parseInt(publishedYear) : undefined,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      // Local asset paths (primary)
      localFileUrl: localBookPath,
      localCoverUrl: localCoverPath,
      // Cloudinary paths (backup)
      fileUrl: bookFileData ? bookFileData.secure_url : null,
      filePublicId: bookFileData ? bookFileData.public_id : null,
      fileFormat: getFileFormat(req.files.bookFile[0]),
      fileSize: req.files.bookFile[0].size,
      coverImageUrl: coverImageData ? coverImageData.secure_url : null,
      coverImagePublicId: coverImageData ? coverImageData.public_id : null,
      uploadedBy: req.user.id // Assuming user is authenticated
    };

    console.log('📚 Book data prepared:', {
      title: bookData.title,
      author: bookData.author,
      fileFormat: bookData.fileFormat,
      fileSize: bookData.fileSize,
      uploadedBy: bookData.uploadedBy
    });

    const book = new Book(bookData);
    await book.save();

    console.log('✅ Book saved successfully with ID:', book._id);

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
    console.error('❌ Upload book error:', error);
    console.error('Error stack:', error.stack);
    
    // Handle specific MongoDB errors
    if (error.code === 11000) {
      // Duplicate key error
      const field = Object.keys(error.keyPattern)[0];
      const value = error.keyValue[field];
      
      if (field === 'isbn') {
        return res.status(400).json({
          success: false,
          message: `A book with ISBN "${value}" already exists. Please use a different ISBN or update the existing book.`,
          error: 'Duplicate ISBN',
          duplicateField: field,
          duplicateValue: value
        });
      }
      
      return res.status(400).json({
        success: false,
        message: `A book with this ${field} already exists.`,
        error: `Duplicate ${field}`,
        duplicateField: field,
        duplicateValue: value
      });
    }
    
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


// Get book for online reading (public access)
export const getBookForReading = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // Increment view count
    await book.incrementViews();

    // Use the Cloudinary URL directly from MongoDB - no processing needed
    let readUrl = null;
    
    if (book.fileUrl) {
      // Use the stored Cloudinary URL directly
      readUrl = book.fileUrl;
      console.log(`✅ Using direct Cloudinary URL: ${readUrl}`);
    } else {
      // Fallback to streaming proxy if no Cloudinary URL
      const protocol = (req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0];
      const baseUrl = `${protocol}://${req.get('host')}`;
      readUrl = `${baseUrl}/api/library/${book._id}/stream`;
      console.log(`🔄 Falling back to streaming proxy: ${readUrl}`);
    }

    res.json({
      success: true,
      message: 'Book ready for reading',
      readUrl: readUrl,
      downloadUrl: readUrl, // Use the same URL - extension will be handled in frontend
      data: {
        title: book.title,
        author: book.author,
        description: book.description,
        category: book.category,
        language: book.language,
        pages: book.pages,
        fileFormat: book.fileFormat,
        fileSize: book.fileSize,
        views: book.views,
        // Cover image URLs
        localCoverUrl: book.localCoverUrl,
        coverImageUrl: book.coverImageUrl,
        // Use the stored Cloudinary cover URL directly
        coverUrl: book.coverImageUrl
      }
    });
  } catch (error) {
    console.error('Get book for reading error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to prepare book for reading',
      error: error.message
    });
  }
};

// Stream book file through backend (proxy)
export const streamBook = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    console.log('Book data for streaming:', {
      id: book._id,
      title: book.title,
      fileUrl: book.fileUrl,
      localFileUrl: book.localFileUrl,
      fileFormat: book.fileFormat,
      filePublicId: book.filePublicId
    });

    // Always prioritize Cloudinary URLs for consistency
    // Local files are kept as backup but not used in normal operation

    // Fallback to Cloudinary
    if (!book.fileUrl) {
      return res.status(404).json({
        success: false,
        message: 'Book file not found - no file URL available',
        details: 'The book exists but has no file URL. Please re-upload the book.'
      });
    }

    // Use the Cloudinary URL directly - it's already in the correct format
    let fileUrl = book.fileUrl;
    
    // If it's a Cloudinary URL, ensure it's clean
    if (fileUrl.includes('cloudinary.com')) {
      // Remove any existing query parameters
      fileUrl = fileUrl.split('?')[0];
      
      // For PDFs, ensure we're using raw upload (but don't modify if already correct)
      if (book.fileFormat === 'pdf' && fileUrl.includes('/image/upload/')) {
        fileUrl = fileUrl.replace('/image/upload/', '/raw/upload/');
      }
      
      // Don't add .pdf extension - Cloudinary handles this automatically
      console.log('Using Cloudinary URL directly:', fileUrl);
    }

    console.log('Fetching from Cloudinary:', fileUrl);

    // Fetch the file from Cloudinary
    const response = await fetch(fileUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    if (!response.ok) {
      console.error('Cloudinary fetch failed:', response.status, response.statusText, 'URL:', fileUrl);
      return res.status(response.status).json({
        success: false,
        message: 'Failed to fetch book file from Cloudinary',
        details: `HTTP ${response.status}: ${response.statusText}`,
        debug: {
          originalFileUrl: book.fileUrl,
          processedFileUrl: fileUrl,
          filePublicId: book.filePublicId
        }
      });
    }

    // Set appropriate headers for PDF viewing and allow embedding from Netlify
    res.removeHeader('X-Frame-Options');
    res.setHeader('Content-Security-Policy', "frame-ancestors 'self' https://ayrum.netlify.app https://ayrwandadmin.netlify.app");
    res.setHeader('Content-Type', book.fileFormat === 'pdf' ? 'application/pdf' : 'application/octet-stream');
    res.setHeader('Content-Disposition', `inline; filename="${book.title}.${book.fileFormat}"`);
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Vary', 'Origin');

    // Stream the file to the client
    const reader = response.body.getReader();
    const pump = async () => {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(value);
        }
        res.end();
      } catch (error) {
        console.error('Streaming error:', error);
        res.end();
      }
    };
    pump();
  } catch (error) {
    console.error('Stream book error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to stream book file',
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

// Test Cloudinary configuration
export const testCloudinaryConfig = async (req, res) => {
  try {
    const config = {
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME ? '✅ Set' : '❌ Missing',
      api_key: process.env.CLOUDINARY_API_KEY ? '✅ Set' : '❌ Missing',
      api_secret: process.env.CLOUDINARY_API_SECRET ? '✅ Set' : '❌ Missing',
      vercel: process.env.VERCEL === '1' ? '✅ Yes' : '❌ No',
      node_env: process.env.NODE_ENV || 'undefined'
    };
    
    console.log('🔍 Cloudinary configuration check:', config);
    
    res.json({
      success: true,
      message: 'Cloudinary configuration check',
      config,
      environment: {
        vercel: process.env.VERCEL,
        node_env: process.env.NODE_ENV
      }
    });
  } catch (error) {
    console.error('Cloudinary config test error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to test Cloudinary configuration',
      error: error.message
    });
  }
};

// Test POST endpoint without file uploads
export const testPostEndpoint = async (req, res) => {
  try {
    console.log('🧪 Testing POST endpoint without file uploads');
    console.log('Request body:', req.body);
    console.log('Request headers:', req.headers);
    console.log('Request files:', req.files);
    console.log('User:', req.user ? req.user.email : 'No user');
    
    res.json({
      success: true,
      message: 'POST endpoint test successful',
      data: {
        body: req.body,
        hasFiles: !!req.files,
        fileCount: req.files ? Object.keys(req.files).length : 0,
        user: req.user ? req.user.email : null,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('❌ POST endpoint test error:', error);
    res.status(500).json({
      success: false,
      message: 'POST endpoint test failed',
      error: error.message
    });
  }
};