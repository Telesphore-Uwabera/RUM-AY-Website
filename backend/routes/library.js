import express from 'express';
import multer from 'multer';
import { 
  getAllBooks, 
  getBookById, 
  uploadBook, 
  updateBook, 
  deleteBook,
  getBookForReading,
  streamBook,
  getBooksByCategory,
  getFeaturedBooks,
  testCloudinaryConfig,
  testPostEndpoint
} from '../controllers/libraryController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { parseFormData } from '../middleware/parseFormData.js';

const router = express.Router();

// Configure multer for file uploads (Vercel-compatible)
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 25 * 1024 * 1024, // Reduced to 25MB for Vercel compatibility
    files: 2, // Maximum 2 files (book + cover)
    fieldSize: 1024 * 1024 // 1MB for field data
  },
  fileFilter: (req, file, cb) => {
    console.log('🔍 Multer file filter - Processing file:', {
      fieldname: file.fieldname,
      originalname: file.originalname,
      mimetype: file.mimetype,
      size: file.size
    });
    
    try {
      // Allow books (PDF, EPUB, etc.)
      if (file.fieldname === 'bookFile') {
        const allowedTypes = ['application/pdf', 'application/epub+zip', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (allowedTypes.includes(file.mimetype)) {
          console.log('✅ Book file accepted:', file.originalname);
          cb(null, true);
        } else {
          console.log('❌ Book file rejected - invalid type:', file.mimetype);
          cb(new Error('Invalid book file type. Only PDF, EPUB, DOC, DOCX are allowed.'), false);
        }
      }
      // Allow cover images
      else if (file.fieldname === 'coverImage') {
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (allowedTypes.includes(file.mimetype)) {
          console.log('✅ Cover image accepted:', file.originalname);
          cb(null, true);
        } else {
          console.log('❌ Cover image rejected - invalid type:', file.mimetype);
          cb(new Error('Invalid image type. Only JPEG, PNG, WebP are allowed.'), false);
        }
      }
      else {
        console.log('❌ File rejected - invalid field name:', file.fieldname);
        cb(new Error('Invalid field name'), false);
      }
    } catch (error) {
      console.error('❌ Multer file filter error:', error);
      cb(error, false);
    }
  }
});

// Public routes
router.get('/', getAllBooks);
router.get('/featured', getFeaturedBooks);
router.get('/category/:category', getBooksByCategory);
router.get('/test-config', testCloudinaryConfig);
router.get('/:id', getBookById);
router.get('/:id/read', getBookForReading);
router.get('/:id/stream', streamBook);

// Test routes
router.post('/test-post', authenticate, requireAdmin, testPostEndpoint);

// Multer error handling middleware
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    console.error('❌ Multer error:', err);
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large. Maximum size is 25MB.',
        error: err.message
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        message: 'Too many files. Maximum is 2 files (book + cover).',
        error: err.message
      });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        message: 'Unexpected file field.',
        error: err.message
      });
    }
    return res.status(400).json({
      success: false,
      message: 'File upload error.',
      error: err.message
    });
  }
  if (err) {
    console.error('❌ File upload error:', err);
    return res.status(400).json({
      success: false,
      message: err.message || 'File upload error.',
      error: err.message
    });
  }
  next();
};

// Protected routes (admin only)
router.post('/', authenticate, requireAdmin, upload.fields([
  { name: 'bookFile', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 }
]), handleMulterError, parseFormData, uploadBook);
router.put('/:id', authenticate, requireAdmin, upload.fields([
  { name: 'bookFile', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 }
]), handleMulterError, parseFormData, updateBook);
router.delete('/:id', authenticate, requireAdmin, deleteBook);

export default router;
