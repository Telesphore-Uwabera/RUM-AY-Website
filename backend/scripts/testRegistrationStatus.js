import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

const testRegistrationStatus = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');
    
    const Registration = mongoose.model('Registration', new mongoose.Schema({
      event: mongoose.Schema.Types.ObjectId,
      user: mongoose.Schema.Types.ObjectId,
      registrationData: Object,
      status: String,
      paymentStatus: String,
      paymentAmount: Number,
      registrationDate: Date,
      confirmationDate: Date,
      cancellationDate: Date,
      cancellationReason: String,
      isActive: Boolean,
      createdBy: mongoose.Schema.Types.ObjectId,
      updatedBy: mongoose.Schema.Types.ObjectId
    }));
    
    const Event = mongoose.model('Event', new mongoose.Schema({
      title: String,
      capacity: Number,
      registeredCount: Number
    }));
    
    // Test updating registration status
    const registrationId = '68cbb44ae3e3ad4dd01d479b';
    console.log(`🔍 Testing registration status update: ${registrationId}`);
    
    const registration = await Registration.findById(registrationId);
    if (!registration) {
      console.log('❌ Registration not found');
      return;
    }
    
    console.log('📋 Current status:', registration.status);
    
    // Update status to Confirmed
    registration.status = 'Confirmed';
    registration.confirmationDate = new Date();
    registration.updatedBy = new mongoose.Types.ObjectId('68c2aa33109a701f11799042'); // Admin user ID
    await registration.save();
    
    console.log('✅ Registration status updated to:', registration.status);
    console.log('📅 Confirmation date:', registration.confirmationDate);
    
    // Verify the update
    const updatedRegistration = await Registration.findById(registrationId);
    console.log('✅ Verification - Status:', updatedRegistration.status);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas');
  }
};

testRegistrationStatus();
