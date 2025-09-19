import mongoose from 'mongoose';

const verseSchema = new mongoose.Schema({
  reference: {
    type: String,
    required: [true, 'Verse reference is required'],
    trim: true
  },
  text: {
    type: String,
    required: [true, 'Verse text is required'],
    trim: true
  },
  version: {
    type: String,
    required: [true, 'Bible version is required'],
    default: 'NIV'
  },
  book: {
    type: String,
    required: [true, 'Book name is required'],
    trim: true
  },
  chapter: {
    type: Number,
    required: [true, 'Chapter number is required'],
    min: [1, 'Chapter must be at least 1']
  },
  verse: {
    type: String,
    required: [true, 'Verse number is required'],
    trim: true
  },
  category: {
    type: String,
    enum: ['Encouragement', 'Wisdom', 'Love', 'Faith', 'Hope', 'Peace', 'Joy', 'Strength', 'Guidance', 'Forgiveness', 'Salvation', 'Prayer', 'Worship', 'Service', 'Leadership', 'Youth', 'Family'],
    required: [true, 'Verse category is required']
  },
  theme: {
    type: String,
    required: [true, 'Verse theme is required'],
    trim: true
  },
  tags: [String],
  context: {
    type: String,
    trim: true
  },
  commentary: {
    type: String,
    trim: true
  },
  application: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  isDailyVerse: {
    type: Boolean,
    default: false
  },
  featuredDate: {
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
verseSchema.index({ reference: 1 }, { unique: true });
verseSchema.index({ book: 1, chapter: 1 });
verseSchema.index({ category: 1 });
verseSchema.index({ theme: 1 });
verseSchema.index({ isActive: 1, isFeatured: 1 });
verseSchema.index({ isDailyVerse: 1 });
verseSchema.index({ tags: 1 });
verseSchema.index({ featuredDate: -1 });

// Virtual for formatted reference
verseSchema.virtual('formattedReference').get(function() {
  return `${this.book} ${this.chapter}:${this.verse}`;
});

// Virtual for short text
verseSchema.virtual('shortText').get(function() {
  if (this.text.length <= 100) return this.text;
  return this.text.substring(0, 100) + '...';
});

// Instance method to increment views
verseSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Instance method to like verse
verseSchema.methods.like = function() {
  this.likes += 1;
  return this.save();
};

// Instance method to share verse
verseSchema.methods.share = function() {
  this.shares += 1;
  return this.save();
};

// Instance method to set as daily verse
verseSchema.methods.setAsDailyVerse = function() {
  this.isDailyVerse = true;
  this.featuredDate = new Date();
  return this.save();
};

// Static method to find daily verse
verseSchema.statics.findDailyVerse = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return this.findOne({
    featuredDate: { $gte: today, $lt: tomorrow },
    isActive: true,
    isDailyVerse: true
  });
};

// Static method to find verses by category
verseSchema.statics.findByCategory = function(category) {
  return this.find({
    category,
    isActive: true
  }).sort({ book: 1, chapter: 1, verse: 1 });
};

// Static method to find verses by book
verseSchema.statics.findByBook = function(book) {
  return this.find({
    book,
    isActive: true
  }).sort({ chapter: 1, verse: 1 });
};

// Static method to find featured verses
verseSchema.statics.findFeatured = function(limit = 10) {
  return this.find({
    isFeatured: true,
    isActive: true
  }).sort({ featuredDate: -1 }).limit(limit);
};

// Static method to search verses
verseSchema.statics.searchVerses = function(query) {
  return this.find({
    $or: [
      { text: { $regex: query, $options: 'i' } },
      { reference: { $regex: query, $options: 'i' } },
      { theme: { $regex: query, $options: 'i' } },
      { tags: { $in: [new RegExp(query, 'i')] } }
    ],
    isActive: true
  }).sort({ book: 1, chapter: 1, verse: 1 });
};

// Static method to find random verse
verseSchema.statics.findRandom = function(category = null) {
  const query = { isActive: true };
  if (category) query.category = category;
  
  return this.countDocuments(query).then(count => {
    const random = Math.floor(Math.random() * count);
    return this.findOne(query).skip(random);
  });
};

const Verse = mongoose.model('Verse', verseSchema);

export default Verse;
