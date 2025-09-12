import mongoose from 'mongoose';

const clubSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Club name is required'],
    trim: true,
    unique: true,
    enum: ['Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM']
  },
  description: {
    type: String,
    required: [true, 'Club description is required'],
    trim: true
  },
  shortDescription: {
    type: String,
    maxlength: [300, 'Short description cannot exceed 300 characters']
  },
  mission: {
    type: String,
    required: [true, 'Club mission is required'],
    trim: true
  },
  vision: {
    type: String,
    required: [true, 'Club vision is required'],
    trim: true
  },
  ageRange: {
    min: {
      type: Number,
      required: [true, 'Minimum age is required'],
      min: [0, 'Minimum age cannot be negative']
    },
    max: {
      type: Number,
      required: [true, 'Maximum age is required'],
      max: [100, 'Maximum age cannot exceed 100']
    }
  },
  requirements: [String],
  activities: [String],
  benefits: [String],
  meetingSchedule: {
    frequency: {
      type: String,
      enum: ['Weekly', 'Bi-weekly', 'Monthly', 'Quarterly', 'As Needed'],
      required: [true, 'Meeting frequency is required']
    },
    day: {
      type: String,
      enum: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      required: [true, 'Meeting day is required']
    },
    time: {
      type: String,
      required: [true, 'Meeting time is required']
    },
    location: {
      type: String,
      required: [true, 'Meeting location is required']
    }
  },
  leaders: [{
    name: {
      type: String,
      required: [true, 'Leader name is required']
    },
    position: {
      type: String,
      required: [true, 'Leader position is required']
    },
    email: String,
    phone: String,
    bio: String,
    image: String,
    isMain: {
      type: Boolean,
      default: false
    }
  }],
  members: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  memberCount: {
    type: Number,
    default: 0
  },
  maxMembers: {
    type: Number,
    min: [1, 'Maximum members must be at least 1']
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
  documents: [{
    name: String,
    url: String,
    publicId: String,
    type: String,
    description: String
  }],
  achievements: [{
    title: String,
    description: String,
    date: Date,
    image: String
  }],
  upcomingEvents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event'
  }],
  contactInfo: {
    email: {
      type: String,
      required: [true, 'Club email is required']
    },
    phone: String,
    address: String,
    socialMedia: {
      facebook: String,
      instagram: String,
      twitter: String,
      whatsapp: String
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isAcceptingMembers: {
    type: Boolean,
    default: true
  },
  color: {
    type: String,
    required: [true, 'Club color is required']
  },
  icon: {
    type: String,
    required: [true, 'Club icon is required']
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
clubSchema.index({ name: 1 });
clubSchema.index({ isActive: 1 });
clubSchema.index({ isAcceptingMembers: 1 });
clubSchema.index({ 'ageRange.min': 1, 'ageRange.max': 1 });

// Virtual for main image
clubSchema.virtual('mainImage').get(function() {
  const mainImg = this.images.find(img => img.isMain);
  return mainImg || this.images[0] || null;
});

// Virtual for main leader
clubSchema.virtual('mainLeader').get(function() {
  const mainLeader = this.leaders.find(leader => leader.isMain);
  return mainLeader || this.leaders[0] || null;
});

// Virtual for age range display
clubSchema.virtual('ageRangeDisplay').get(function() {
  return `${this.ageRange.min}-${this.ageRange.max} years`;
});

// Virtual for member availability
clubSchema.virtual('hasSpace').get(function() {
  if (!this.maxMembers) return true;
  return this.memberCount < this.maxMembers;
});

// Instance method to increment views
clubSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Instance method to add member
clubSchema.methods.addMember = function(userId) {
  if (!this.members.includes(userId)) {
    this.members.push(userId);
    this.memberCount = this.members.length;
    return this.save();
  }
  return Promise.resolve(this);
};

// Instance method to remove member
clubSchema.methods.removeMember = function(userId) {
  this.members = this.members.filter(member => member.toString() !== userId.toString());
  this.memberCount = this.members.length;
  return this.save();
};

// Instance method to update member count
clubSchema.methods.updateMemberCount = function() {
  this.memberCount = this.members.length;
  return this.save();
};

// Static method to find active clubs
clubSchema.statics.findActive = function() {
  return this.find({ isActive: true }).sort({ name: 1 });
};

// Static method to find clubs accepting members
clubSchema.statics.findAcceptingMembers = function() {
  return this.find({
    isActive: true,
    isAcceptingMembers: true
  }).sort({ name: 1 });
};

// Static method to find club by name
clubSchema.statics.findByName = function(name) {
  return this.findOne({ name, isActive: true });
};

// Static method to find clubs by age range
clubSchema.statics.findByAgeRange = function(age) {
  return this.find({
    isActive: true,
    'ageRange.min': { $lte: age },
    'ageRange.max': { $gte: age }
  }).sort({ name: 1 });
};

const Club = mongoose.model('Club', clubSchema);

export default Club;
