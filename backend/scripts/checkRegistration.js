import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

const checkRegistration = async () => {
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
    
    // Check the specific registration ID from the error
    const registrationId = '68cbb44ae3e3ad4dd01d479b';
    console.log(`🔍 Checking registration: ${registrationId}`);
    
    const registration = await Registration.findById(registrationId);
    if (registration) {
      console.log('✅ Registration found:', {
        id: registration._id,
        status: registration.status,
        event: registration.event,
        user: registration.user,
        registrationData: registration.registrationData,
        isActive: registration.isActive,
        createdAt: registration.createdAt
      });
    } else {
      console.log('❌ Registration not found');
      
      // List all registrations to see what's available
      console.log('\n📋 All registrations:');
      const allRegistrations = await Registration.find({}).limit(10);
      allRegistrations.forEach(reg => {
        console.log(`- ${reg._id}: ${reg.status} (Event: ${reg.event})`);
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas');
  }
};

checkRegistration();
