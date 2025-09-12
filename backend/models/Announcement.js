import mongoose from 'mongoose';

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Announcement title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Announcement content is required'],
    trim: true
  },
  shortContent: {
    type: String,
    maxlength: [300, 'Short content cannot exceed 300 characters']
  },
  type: {
    type: String,
    enum: ['General', 'Event', 'Emergency', 'Ministry', 'Club', 'PCM', 'Leadership', 'Spiritual'],
    default: 'General'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  targetAudience: {
    type: String,
    enum: ['All', 'Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM', 'Leaders', 'Parents'],
    default: 'All'
  },
  publishDate: {
    type: Date,
    default: Date.now
  },
  expiryDate: {
    type: Date
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPinned: {
    type: Boolean,
    default: false
  },
  attachments: [{
    name: String,
    url: String,
    publicId: String,
    type: String,
    size: Number
  }],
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
  relatedEvent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  },
  relatedClub: {
    type: String,
    enum: ['Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM']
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
announcementSchema.index({ publishDate: -1 });
announcementSchema.index({ type: 1 });
announcementSchema.index({ priority: 1 });
announcementSchema.index({ targetAudience: 1 });
announcementSchema.index({ isActive: 1, isFeatured: 1 });
announcementSchema.index({ isPinned: 1 });
announcementSchema.index({ tags: 1 });

// Virtual for main image
announcementSchema.virtual('mainImage').get(function() {
  const mainImg = this.images.find(img => img.isMain);
  return mainImg || this.images[0] || null;
});

// Virtual for is expired
announcementSchema.virtual('isExpired').get(function() {
  if (!this.expiryDate) return false;
  return new Date() > this.expiryDate;
});

// Virtual for time since published
announcementSchema.virtual('timeSincePublished').get(function() {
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
announcementSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Instance method to like announcement
announcementSchema.methods.like = function() {
  this.likes += 1;
  return this.save();
};

// Instance method to share announcement
announcementSchema.methods.share = function() {
  this.shares += 1;
  return this.save();
};

// Static method to find active announcements
announcementSchema.statics.findActive = function(limit = 10) {
  return this.find({
    isActive: true,
    $or: [
      { expiryDate: { $exists: false } },
      { expiryDate: { $gt: new Date() } }
    ]
  }).sort({ isPinned: -1, publishDate: -1 }).limit(limit);
};

// Static method to find featured announcements
announcementSchema.statics.findFeatured = function() {
  return this.find({
    isFeatured: true,
    isActive: true,
    $or: [
      { expiryDate: { $exists: false } },
      { expiryDate: { $gt: new Date() } }
    ]
  }).sort({ publishDate: -1 });
};

// Static method to find announcements by type
announcementSchema.statics.findByType = function(type) {
  return this.find({
    type,
    isActive: true,
    $or: [
      { expiryDate: { $exists: false } },
      { expiryDate: { $gt: new Date() } }
    ]
  }).sort({ publishDate: -1 });
};

// Static method to find urgent announcements
announcementSchema.statics.findUrgent = function() {
  return this.find({
    priority: 'Urgent',
    isActive: true,
    $or: [
      { expiryDate: { $exists: false } },
      { expiryDate: { $gt: new Date() } }
    ]
  }).sort({ publishDate: -1 });
};

const Announcement = mongoose.model('Announcement', announcementSchema);

export default Announcement;
