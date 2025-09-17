import Book from '../models/Book.js';
import { uploadToCloudinary, deleteFromCloudinary, getOptimizedImageUrl } from '../config/cloudinary.js';
import { notifyAdmins } from '../config/mailer.js';
import { createNotification } from './notificationsController.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to copy file to frontend assets and public directories
const copyToFrontendAssets = async (fileBuffer, filename, subfolder = 'books') => {
  try {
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
    if (!req.files || !req.files.bookFile) {
      return res.status(400).json({
        success: false,
        message: 'Book file is required'
      });
    }

    let bookFileData = null;
    let coverImageData = null;
    let localBookPath = null;
    let localCoverPath = null;

    // Process book file
    if (req.files.bookFile) {
      const bookFile = req.files.bookFile[0];
      
      // Generate unique filename
      const fileExtension = bookFile.originalname.split('.').pop();
      const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExtension}`;
      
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
      
      // Upload to Cloudinary as backup (optional)
      try {
      bookFileData = await uploadToCloudinary(bookFile.buffer, 'ay-rwanda/books');
        console.log('✅ Cloudinary backup uploaded:', bookFileData?.secure_url);
      } catch (error) {
        console.error('⚠️ Cloudinary upload failed (non-critical):', error);
        // Continue without Cloudinary - local file is the primary source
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

    // In production, always use Cloudinary URLs for reliability
    // In development, try local files first, then fallback to Cloudinary
    let readUrl = null;
    
    if (process.env.NODE_ENV === 'production') {
      // Production: Use Cloudinary URLs directly or stream through backend
      console.log('🔄 Production mode: Using Cloudinary or streaming proxy');
      const protocol = (req.headers['x-forwarded-proto'] || req.protocol || 'https').split(',')[0];
      const baseUrl = `${protocol}://${req.get('host')}`;
      readUrl = `${baseUrl}/api/library/${book._id}/stream`;
    } else {
      // Development: Try local files first, then fallback to Cloudinary
      if (book.localFileUrl) {
        try {
          const filename = book.localFileUrl.split('/').pop();
          const localDiskPath = path.join(__dirname, '..', 'public', 'books', filename);
          const exists = fs.existsSync(localDiskPath);
          
          if (exists) {
            // Verify file is readable
            const stats = await fs.promises.stat(localDiskPath);
            if (stats.size > 0) {
              readUrl = `http://localhost:5000/books/${filename}`;
              console.log(`✅ Local file found and ready: ${filename} (${stats.size} bytes)`);
            } else {
              console.warn(`⚠️ Local file exists but is empty: ${filename}`);
            }
          } else {
            console.warn(`⚠️ Local file not found: ${localDiskPath}`);
          }
        } catch (e) {
          console.error('❌ Error checking local book path:', e.message);
        }
      } else {
        console.warn('⚠️ No local file URL in database for book:', book._id);
      }

      // Fallback: stream through backend proxy (only if local file fails)
      if (!readUrl) {
        console.log('🔄 Falling back to streaming proxy for book:', book._id);
        readUrl = `http://localhost:5000/api/library/${book._id}/stream`;
      }
    }

    res.json({
      success: true,
      message: 'Book ready for reading',
      readUrl: readUrl,
      downloadUrl: readUrl, // For download functionality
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
        // Use production-ready cover URL
        coverUrl: process.env.NODE_ENV === 'production' ? 
          book.coverImageUrl : // In production, use Cloudinary cover URL
          (book.localCoverUrl ? 
            `http://localhost:5000/books/${book.localCoverUrl.split('/').pop()}` : 
            book.coverImageUrl) // In development, try local first, then Cloudinary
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

    // Try local file first
    if (book.localFileUrl) {
      try {
        const filename = book.localFileUrl.split('/').pop();
        const localDiskPath = path.join(__dirname, '..', 'public', 'books', filename);
        const exists = fs.existsSync(localDiskPath);
        
        if (exists) {
          console.log('Serving local file:', localDiskPath);
          // Set appropriate headers for PDF viewing
          res.removeHeader('X-Frame-Options');
          res.setHeader('Content-Security-Policy', "frame-ancestors 'self' https://ayrum.netlify.app https://ayrwandadmin.netlify.app");
          res.setHeader('Content-Type', book.fileFormat === 'pdf' ? 'application/pdf' : 'application/octet-stream');
          res.setHeader('Content-Disposition', `inline; filename="${book.title}.${book.fileFormat}"`);
          res.setHeader('Cache-Control', 'public, max-age=3600');
          res.setHeader('Access-Control-Allow-Origin', '*');
          res.setHeader('Vary', 'Origin');
          
          // Stream the local file
          const fileStream = fs.createReadStream(localDiskPath);
          fileStream.pipe(res);
          return;
        }
      } catch (error) {
        console.error('Error serving local file:', error);
      }
    }

    // Fallback to Cloudinary
    if (!book.fileUrl) {
      return res.status(404).json({
        success: false,
        message: 'Book file not found - no file URL available',
        details: 'The book exists but has no file URL. Please re-upload the book.'
      });
    }

    // Build a Cloudinary URL that serves PDFs as raw to avoid 401
    let fileUrl = book.fileUrl;
    
    // If it's a Cloudinary URL, try to make it publicly accessible
    if (fileUrl.includes('cloudinary.com')) {
      // Remove any existing query parameters
      fileUrl = fileUrl.split('?')[0];
      
      if (book.fileFormat === 'pdf') {
        // Ensure resource_type=raw for PDFs: switch /image/upload/ to /raw/upload/
        fileUrl = fileUrl.replace('/image/upload/', '/raw/upload/');
        // Ensure the extension ends with .pdf
        if (!/\.pdf$/i.test(fileUrl)) {
          fileUrl = `${fileUrl}.pdf`;
        }
      }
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
    response.body.pipe(res);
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