import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Event description is required'],
    trim: true
  },
  shortDescription: {
    type: String,
    maxlength: [300, 'Short description cannot exceed 300 characters']
  },
  eventType: {
    type: String,
    enum: ['Camp', 'Conference', 'Workshop', 'Retreat', 'Social', 'Sports', 'Ministry', 'Other'],
    required: true
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  startTime: {
    type: String,
    required: [true, 'Start time is required']
  },
  endTime: {
    type: String,
    required: [true, 'End time is required']
  },
  location: {
    name: {
      type: String,
      required: [true, 'Location name is required']
    },
    address: {
      type: String,
      required: [true, 'Location address is required']
    },
    city: {
      type: String,
      required: [true, 'City is required']
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  organizer: {
    name: {
      type: String,
      required: [true, 'Organizer name is required']
    },
    email: {
      type: String,
      required: [true, 'Organizer email is required']
    },
    phone: String
  },
  requiresRegistration: {
    type: Boolean,
    default: true
  },
  capacity: {
    type: Number,
    min: [1, 'Capacity must be at least 1']
  },
  registeredCount: {
    type: Number,
    default: 0
  },
  registrationDeadline: {
    type: Date
  },
  registrationFee: {
    amount: {
      type: Number,
      min: [0, 'Fee cannot be negative'],
      default: 0
    },
    currency: {
      type: String,
      default: 'RWF'
    },
    includes: [String] // What's included in the fee
  },
  requirements: [String], // What participants need to bring
  agenda: [{
    time: String,
    activity: String,
    description: String
  }],
  speakers: [{
    name: String,
    title: String,
    bio: String,
    image: String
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
  documents: [{
    name: String,
    url: String,
    publicId: String,
    type: String
  }],
  tags: [String],
  targetAudience: {
    type: String,
    enum: ['All Youth', 'Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM', 'Leaders', 'Parents'],
    default: 'All Youth'
  },
  ageRange: {
    min: {
      type: Number,
      min: 0
    },
    max: {
      type: Number,
      max: 100
    }
  },
  isOnline: {
    type: Boolean,
    default: false
  },
  onlineLink: String,
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['Draft', 'Published', 'Cancelled', 'Completed'],
    default: 'Draft'
  },
  views: {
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
eventSchema.index({ startDate: 1 });
eventSchema.index({ eventType: 1 });
eventSchema.index({ location: 1 });
eventSchema.index({ isActive: 1, status: 1 });
eventSchema.index({ isFeatured: 1 });
eventSchema.index({ tags: 1 });

// Virtual for event duration
eventSchema.virtual('duration').get(function() {
  if (this.startDate && this.endDate) {
    const diffTime = Math.abs(this.endDate - this.startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }
  return null;
});

// Virtual for registration status
eventSchema.virtual('registrationStatus').get(function() {
  if (!this.registrationDeadline) return 'Open';
  const now = new Date();
  if (now > this.registrationDeadline) return 'Closed';
  if (this.capacity && this.registeredCount >= this.capacity) return 'Full';
  return 'Open';
});

// Virtual for main image
eventSchema.virtual('mainImage').get(function() {
  if (!this.images || !Array.isArray(this.images)) return null;
  const mainImg = this.images.find(img => img.isMain);
  return mainImg || this.images[0] || null;
});

// Instance method to increment views
eventSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Instance method to update registration count
eventSchema.methods.updateRegistrationCount = function() {
  return mongoose.model('Registration').countDocuments({ event: this._id, status: 'Confirmed', isActive: true })
    .then(count => {
      this.registeredCount = count;
      return this.save();
    });
};

// Static method to find upcoming events
eventSchema.statics.findUpcoming = function(limit = 10) {
  return this.find({
    startDate: { $gte: new Date() },
    isActive: true,
    status: 'Published'
  }).sort({ startDate: 1 }).limit(limit);
};

// Static method to find events by type
eventSchema.statics.findByType = function(eventType) {
  return this.find({ eventType, isActive: true, status: 'Published' }).sort({ startDate: 1 });
};

// Static method to find featured events
eventSchema.statics.findFeatured = function() {
  return this.find({ isFeatured: true, isActive: true, status: 'Published' }).sort({ startDate: 1 });
};

const Event = mongoose.model('Event', eventSchema);

export default Event;
