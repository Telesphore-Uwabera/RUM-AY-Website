import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true,
    maxlength: [100, 'Author name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Book description is required'],
    trim: true,
    maxlength: [150, 'Description cannot exceed 150 characters for better card display']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Spiritual', 'Educational', 'Youth Ministry', 'Leadership', 'Bible Study', 'Other'],
    default: 'Other'
  },
  language: {
    type: String,
    required: [true, 'Language is required'],
    enum: ['English', 'Kinyarwanda', 'French', 'Swahili'],
    default: 'English'
  },
  
  // Local asset paths (primary)
  localFileUrl: {
    type: String,
    default: null
  },
  localCoverUrl: {
    type: String,
    default: null
  },
  
  // Cloudinary file information (backup)
  fileUrl: {
    type: String,
    default: null
  },
  filePublicId: {
    type: String,
    default: null
  },
  fileFormat: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: [true, 'File size is required']
  },
  
  // Cover image information
  coverImageUrl: {
    type: String,
    default: null
  },
  coverImagePublicId: {
    type: String,
    default: null
  },
  
  // Book metadata
  pages: {
    type: Number,
    min: [1, 'Pages must be at least 1']
  },
  isbn: {
    type: String,
    unique: true,
    sparse: true // Allows multiple null values
  },
  publishedYear: {
    type: Number,
    min: [1000, 'Invalid year'],
    max: [new Date().getFullYear(), 'Year cannot be in the future']
  },
  
  // Status and visibility
  featured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Analytics
  views: {
    type: Number,
    default: 0,
    min: [0, 'Views cannot be negative']
  },
  
  // Tags for search and filtering
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  
  // User who uploaded the book
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Uploader information is required']
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
// Note: Text search index removed due to MongoDB Atlas language support limitations
// Search will be handled at the application level using regex queries
bookSchema.index({ category: 1 });
bookSchema.index({ language: 1 });
bookSchema.index({ featured: 1 });
bookSchema.index({ isActive: 1 });
bookSchema.index({ createdAt: -1 });

// Virtual for file size in MB
bookSchema.virtual('fileSizeMB').get(function() {
  return (this.fileSize / (1024 * 1024)).toFixed(2);
});

// Virtual for production-ready file URL
bookSchema.virtual('productionFileUrl').get(function() {
  // In production, always use Cloudinary URLs for reliability
  if (process.env.NODE_ENV === 'production') {
    return this.fileUrl; // Use Cloudinary URL directly in production
  } else {
    // In development, try local files first
    if (this.localFileUrl) {
      const filename = this.localFileUrl.split('/').pop();
      return `http://localhost:5000/books/${filename}`;
    }
    // Fallback to Cloudinary URL
    return this.fileUrl;
  }
});

// Virtual for production-ready cover image URL
bookSchema.virtual('coverUrl').get(function() {
  // In production, always use Cloudinary URLs for reliability
  if (process.env.NODE_ENV === 'production') {
    return this.coverImageUrl; // Use Cloudinary cover URL directly in production
  } else {
    // In development, try local files first
    if (this.localCoverUrl) {
      const filename = this.localCoverUrl.split('/').pop();
      return `http://localhost:5000/books/${filename}`;
    }
    // Fallback to Cloudinary cover image URL
    return this.coverImageUrl;
  }
});

// Pre-save middleware to update the updatedAt field
bookSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Static method to find featured books
bookSchema.statics.findFeatured = function() {
  return this.find({ featured: true, isActive: true }).sort({ createdAt: -1 });
};

// Static method to find books by category
bookSchema.statics.findByCategory = function(category) {
  return this.find({ category, isActive: true }).sort({ createdAt: -1 });
};


// Instance method to increment views
bookSchema.methods.incrementViews = function() {
  this.views = (this.views || 0) + 1;
  return this.save();
};

const Book = mongoose.model('Book', bookSchema);

export default Book;
