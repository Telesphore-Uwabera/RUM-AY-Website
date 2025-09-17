import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters']
  },
  role: {
    type: String,
    enum: ['admin', 'leader', 'member'],
    default: 'member'
  },
  club: {
    type: String,
    enum: ['Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM', 'None'],
    default: 'None'
  },
  profileImage: {
    type: String,
    default: null
  },
  profileImagePublicId: {
    type: String,
    default: null
  },
  phone: {
    type: String,
    trim: true
  },
  dateOfBirth: {
    type: Date
  },
  address: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isEmailVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: {
    type: Date
  },
  loginCount: {
    type: Number,
    default: 0
  },
  preferences: {
    language: {
      type: String,
      enum: ['English', 'Kinyarwanda', 'French', 'Swahili'],
      default: 'English'
    },
    notifications: {
      email: { type: Boolean, default: true },
      events: { type: Boolean, default: true },
      announcements: { type: Boolean, default: true }
    }
  },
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

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ role: 1 });
userSchema.index({ club: 1 });
userSchema.index({ isActive: 1 });

// Virtual for user's age
userSchema.virtual('age').get(function() {
  if (this.dateOfBirth) {
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }
  return null;
});

// Virtual for club age requirements
userSchema.virtual('clubAgeRequirements').get(function() {
  const age = this.age;
  if (!age) return null;
  
  const requirements = {
    'Adventurers': { min: 6, max: 9 },
    'Pathfinders': { min: 10, max: 15 },
    'Ambassadors': { min: 16, max: 21 },
    'Master Guide': { min: 16, max: null }, // 16 and above
    'PCM': { min: 18, max: null }, // 18 and above
    'None': { min: null, max: null }
  };
  
  return requirements[this.club] || null;
});

// Virtual to check if user meets club age requirements
userSchema.virtual('meetsClubAgeRequirements').get(function() {
  const age = this.age;
  const requirements = this.clubAgeRequirements;
  
  if (!age || !requirements) return true; // Skip validation if no age or requirements
  
  if (requirements.min !== null && age < requirements.min) return false;
  if (requirements.max !== null && age > requirements.max) return false;
  
  return true;
});

// Pre-save middleware to validate club age requirements
userSchema.pre('save', function(next) {
  if (this.isModified('club') || this.isModified('dateOfBirth')) {
    const age = this.age;
    const requirements = this.clubAgeRequirements;
    
    if (age && requirements) {
      if (requirements.min !== null && age < requirements.min) {
        return next(new Error(`${this.club} club requires minimum age of ${requirements.min} years. Current age: ${age}`));
      }
      if (requirements.max !== null && age > requirements.max) {
        return next(new Error(`${this.club} club requires maximum age of ${requirements.max} years. Current age: ${age}`));
      }
    }
  }
  next();
});

// Pre-save middleware to hash password
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Pre-save middleware to update updatedAt
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Instance method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Instance method to update last login
userSchema.methods.updateLastLogin = function() {
  this.lastLogin = new Date();
  this.loginCount += 1;
  return this.save();
};

// Static method to find users by role
userSchema.statics.findByRole = function(role) {
  return this.find({ role, isActive: true }).sort({ createdAt: -1 });
};

// Static method to find users by club
userSchema.statics.findByClub = function(club) {
  return this.find({ club, isActive: true }).sort({ createdAt: -1 });
};

const User = mongoose.model('User', userSchema);

export default User;
