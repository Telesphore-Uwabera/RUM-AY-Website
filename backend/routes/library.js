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
  testCloudinaryConfig
} from '../controllers/libraryController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { parseFormData } from '../middleware/parseFormData.js';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB limit
    files: 2 // Maximum 2 files (book + cover)
  },
  fileFilter: (req, file, cb) => {
    // Allow books (PDF, EPUB, etc.)
    if (file.fieldname === 'bookFile') {
      const allowedTypes = ['application/pdf', 'application/epub+zip', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Invalid book file type. Only PDF, EPUB, DOC, DOCX are allowed.'), false);
      }
    }
    // Allow cover images
    else if (file.fieldname === 'coverImage') {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
      } else {
        cb(new Error('Invalid image type. Only JPEG, PNG, WebP are allowed.'), false);
      }
    }
    else {
      cb(new Error('Invalid field name'), false);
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

// Protected routes (admin only)
router.post('/', authenticate, requireAdmin, upload.fields([
  { name: 'bookFile', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 }
]), parseFormData, uploadBook);
router.put('/:id', authenticate, requireAdmin, upload.fields([
  { name: 'bookFile', maxCount: 1 },
  { name: 'coverImage', maxCount: 1 }
]), parseFormData, updateBook);
router.delete('/:id', authenticate, requireAdmin, deleteBook);

export default router;
