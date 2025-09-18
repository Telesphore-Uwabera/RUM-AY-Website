import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { sendRegistrationNotification } from '../services/notificationService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

const testRegistrationEmail = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');
    
    // Test with the existing registration
    const registrationId = '68cbb44ae3e3ad4dd01d479b';
    console.log(`📧 Testing registration email for: ${registrationId}`);
    
    // Test confirmation email
    console.log('\n🎉 Testing CONFIRMATION email...');
    const confirmResult = await sendRegistrationNotification(registrationId, 'registration_confirmed');
    console.log('Confirmation result:', confirmResult);
    
    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Test rejection email
    console.log('\n❌ Testing REJECTION email...');
    const rejectResult = await sendRegistrationNotification(registrationId, 'registration_rejected', {
      cancellationReason: 'Event capacity has been reached. We apologize for any inconvenience.'
    });
    console.log('Rejection result:', rejectResult);
    
    // Wait a moment
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Test general update email
    console.log('\n📝 Testing UPDATE email...');
    const updateResult = await sendRegistrationNotification(registrationId, 'registration_updated');
    console.log('Update result:', updateResult);
    
    console.log('\n✅ Email testing completed!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas');
  }
};

testRegistrationEmail();
