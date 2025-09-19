import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: [true, 'Event is required']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false // Allow null for public registrations
  },
  registrationData: {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [0, 'Age cannot be negative']
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: [true, 'Gender is required']
    },
    club: {
      type: String,
      enum: ['Adventurers', 'Pathfinders', 'Ambassadors', 'Master Guide', 'PCM', 'None'],
      default: 'None'
    },
    emergencyContact: {
      name: {
        type: String,
        required: [true, 'Emergency contact name is required']
      },
      phone: {
        type: String,
        required: [true, 'Emergency contact phone is required']
      },
      relationship: {
        type: String,
        required: [true, 'Emergency contact relationship is required']
      }
    },
    medicalInfo: {
      allergies: String,
      medications: String,
      conditions: String,
      dietaryRestrictions: String
    },
    specialRequests: String,
    tshirtSize: {
      type: String,
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL']
    },
    accommodation: {
      type: String,
      enum: ['Camping', 'Dormitory', 'Hotel', 'Own Arrangement']
    },
    transportation: {
      type: String,
      enum: ['Provided', 'Own Transport', 'Public Transport']
    }
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled', 'Waitlisted', 'Rejected'],
    default: 'Pending'
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Paid', 'Partial', 'Refunded', 'Waived'],
    default: 'Pending'
  },
  paymentAmount: {
    type: Number,
    min: [0, 'Payment amount cannot be negative'],
    default: 0
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Bank Transfer', 'Mobile Money', 'Credit Card', 'Other']
  },
  paymentReference: String,
  paymentDate: Date,
  registrationDate: {
    type: Date,
    default: Date.now
  },
  confirmationDate: Date,
  cancellationDate: Date,
  cancellationReason: String,
  notes: String,
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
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
registrationSchema.index({ event: 1 });
registrationSchema.index({ user: 1 });
registrationSchema.index({ status: 1 });
registrationSchema.index({ paymentStatus: 1 });
registrationSchema.index({ registrationDate: -1 });
registrationSchema.index({ 'registrationData.email': 1 });

// Compound index to prevent duplicate registrations (only when user is not null)
registrationSchema.index({ event: 1, user: 1 }, { unique: true, partialFilterExpression: { user: { $ne: null } } });

// Compound index to prevent duplicate registrations by email for the same event
registrationSchema.index({ event: 1, 'registrationData.email': 1 }, { unique: true });

// Virtual for registration age
registrationSchema.virtual('registrationAge').get(function() {
  const now = new Date();
  const diffTime = Math.abs(now - this.registrationDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for is confirmed
registrationSchema.virtual('isConfirmed').get(function() {
  return this.status === 'Confirmed';
});

// Virtual for is pending
registrationSchema.virtual('isPending').get(function() {
  return this.status === 'Pending';
});

// Virtual for is cancelled
registrationSchema.virtual('isCancelled').get(function() {
  return this.status === 'Cancelled';
});

// Instance method to confirm registration
registrationSchema.methods.confirm = function(confirmedBy) {
  this.status = 'Confirmed';
  this.confirmationDate = new Date();
  this.updatedBy = confirmedBy;
  return this.save();
};

// Instance method to cancel registration
registrationSchema.methods.cancel = function(reason, cancelledBy) {
  this.status = 'Cancelled';
  this.cancellationDate = new Date();
  this.cancellationReason = reason;
  this.updatedBy = cancelledBy;
  return this.save();
};

// Instance method to update payment
registrationSchema.methods.updatePayment = function(amount, method, reference, updatedBy) {
  this.paymentAmount = amount;
  this.paymentMethod = method;
  this.paymentReference = reference;
  this.paymentDate = new Date();
  this.paymentStatus = amount > 0 ? 'Paid' : 'Pending';
  this.updatedBy = updatedBy;
  return this.save();
};

// Static method to find registrations by event
registrationSchema.statics.findByEvent = function(eventId) {
  return this.find({ event: eventId, isActive: true })
    .populate('user', 'name email phone club')
    .sort({ registrationDate: -1 });
};

// Static method to find registrations by user
registrationSchema.statics.findByUser = function(userId) {
  return this.find({ user: userId, isActive: true })
    .populate('event', 'title startDate endDate location')
    .sort({ registrationDate: -1 });
};

// Static method to find confirmed registrations
registrationSchema.statics.findConfirmed = function(eventId) {
  return this.find({ event: eventId, status: 'Confirmed', isActive: true })
    .populate('user', 'name email phone club')
    .sort({ registrationDate: -1 });
};

// Static method to find pending registrations
registrationSchema.statics.findPending = function(eventId) {
  return this.find({ event: eventId, status: 'Pending', isActive: true })
    .populate('user', 'name email phone club')
    .sort({ registrationDate: -1 });
};

// Static method to get registration statistics
registrationSchema.statics.getStatistics = function(eventId) {
  return this.aggregate([
    { $match: { event: mongoose.Types.ObjectId(eventId), isActive: true } },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 }
      }
    }
  ]);
};

// Static method to check if user is registered
registrationSchema.statics.isUserRegistered = function(eventId, userId) {
  return this.findOne({ event: eventId, user: userId, isActive: true });
};

const Registration = mongoose.model('Registration', registrationSchema);

export default Registration;
