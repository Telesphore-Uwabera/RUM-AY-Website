import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'News title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'News content is required'],
    trim: true
  },
  shortContent: {
    type: String,
    maxlength: [300, 'Short content cannot exceed 300 characters']
  },
  category: {
    type: String,
    enum: ['General', 'Events', 'Ministry', 'Youth', 'Leadership', 'Community', 'International'],
    default: 'General'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Breaking'],
    default: 'Medium'
  },
  publishDate: {
    type: Date,
    default: Date.now
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isBreaking: {
    type: Boolean,
    default: false
  },
  images: [{
    url: String,
    publicId: String,
    caption: String,
    isMain: {
      type: Boolean,
      default: false
    }
  }],
  tags: [String],
  source: {
    type: String,
    trim: true
  },
  author: {
    name: {
      type: String,
      required: [true, 'Author name is required']
    },
    email: String,
    title: String
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  shares: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
newsSchema.index({ publishDate: -1 });
newsSchema.index({ category: 1 });
newsSchema.index({ priority: 1 });
newsSchema.index({ isActive: 1, isFeatured: 1 });
newsSchema.index({ isBreaking: 1 });
newsSchema.index({ tags: 1 });

// Virtual for main image
newsSchema.virtual('mainImage').get(function() {
  const mainImg = this.images.find(img => img.isMain);
  return mainImg || this.images[0] || null;
});

// Virtual for time since published
newsSchema.virtual('timeSincePublished').get(function() {
  const now = new Date();
  const diffTime = Math.abs(now - this.publishDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.ceil(diffDays / 30)} months ago`;
  return `${Math.ceil(diffDays / 365)} years ago`;
});

// Instance method to increment views
newsSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Instance method to like news
newsSchema.methods.like = function() {
  this.likes += 1;
  return this.save();
};

// Instance method to share news
newsSchema.methods.share = function() {
  this.shares += 1;
  return this.save();
};

// Static method to find latest news
newsSchema.statics.findLatest = function(limit = 3) {
  return this.find({
    isActive: true
  }).sort({ publishDate: -1 }).limit(limit);
};

// Static method to find breaking news
newsSchema.statics.findBreaking = function() {
  return this.find({
    isBreaking: true,
    isActive: true
  }).sort({ publishDate: -1 });
};

// Static method to find featured news
newsSchema.statics.findFeatured = function() {
  return this.find({
    isFeatured: true,
    isActive: true
  }).sort({ publishDate: -1 });
};

const News = mongoose.model('News', newsSchema);

export default News;
