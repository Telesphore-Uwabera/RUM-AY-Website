import mongoose from 'mongoose';

const devotionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Devotion title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Devotion content is required'],
    trim: true
  },
  scripture: {
    reference: {
      type: String,
      required: [true, 'Scripture reference is required'],
      trim: true
    },
    text: {
      type: String,
      required: [true, 'Scripture text is required'],
      trim: true
    },
    version: {
      type: String,
      default: 'NIV'
    }
  },
  theme: {
    type: String,
    required: [true, 'Devotion theme is required'],
    trim: true
  },
  author: {
    name: {
      type: String,
      required: [true, 'Author name is required'],
      trim: true
    },
    title: String,
    bio: String,
    image: String
  },
  date: {
    type: Date,
    required: [true, 'Devotion date is required']
  },
  category: {
    type: String,
    enum: ['Daily', 'Weekly', 'Special', 'Seasonal', 'Youth', 'Leadership', 'Family'],
    default: 'Daily'
  },
  targetAudience: {
    type: String,
    enum: ['All', 'Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM', 'Leaders', 'Parents'],
    default: 'All'
  },
  tags: [String],
  prayerPoints: [String],
  reflectionQuestions: [String],
  actionSteps: [String],
  images: [{
    url: String,
    publicId: String,
    caption: String,
    isMain: {
      type: Boolean,
      default: false
    }
  }],
  audioUrl: String,
  videoUrl: String,
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  publishDate: {
    type: Date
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
devotionSchema.index({ date: -1 });
devotionSchema.index({ category: 1 });
devotionSchema.index({ targetAudience: 1 });
devotionSchema.index({ isActive: 1, isPublished: 1 });
devotionSchema.index({ isFeatured: 1 });
devotionSchema.index({ tags: 1 });
devotionSchema.index({ 'scripture.reference': 1 });

// Virtual for main image
devotionSchema.virtual('mainImage').get(function() {
  const mainImg = this.images.find(img => img.isMain);
  return mainImg || this.images[0] || null;
});

// Virtual for formatted date
devotionSchema.virtual('formattedDate').get(function() {
  return this.date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
});

// Virtual for short content
devotionSchema.virtual('shortContent').get(function() {
  if (this.content.length <= 200) return this.content;
  return this.content.substring(0, 200) + '...';
});

// Instance method to increment views
devotionSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Instance method to like devotion
devotionSchema.methods.like = function() {
  this.likes += 1;
  return this.save();
};

// Instance method to share devotion
devotionSchema.methods.share = function() {
  this.shares += 1;
  return this.save();
};

// Instance method to publish devotion
devotionSchema.methods.publish = function() {
  this.isPublished = true;
  this.publishDate = new Date();
  return this.save();
};

// Static method to find today's devotion
devotionSchema.statics.findTodaysDevotion = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return this.findOne({
    date: { $gte: today, $lt: tomorrow },
    isActive: true,
    isPublished: true
  });
};

// Static method to find devotions by date range
devotionSchema.statics.findByDateRange = function(startDate, endDate) {
  return this.find({
    date: { $gte: startDate, $lte: endDate },
    isActive: true,
    isPublished: true
  }).sort({ date: 1 });
};

// Static method to find featured devotions
devotionSchema.statics.findFeatured = function(limit = 5) {
  return this.find({
    isFeatured: true,
    isActive: true,
    isPublished: true
  }).sort({ date: -1 }).limit(limit);
};

// Static method to find devotions by category
devotionSchema.statics.findByCategory = function(category) {
  return this.find({
    category,
    isActive: true,
    isPublished: true
  }).sort({ date: -1 });
};

// Static method to find recent devotions
devotionSchema.statics.findRecent = function(limit = 10) {
  return this.find({
    isActive: true,
    isPublished: true
  }).sort({ date: -1 }).limit(limit);
};

const Devotion = mongoose.model('Devotion', devotionSchema);

export default Devotion;
