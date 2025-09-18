import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { sendRegistrationNotification } from '../services/notificationService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

const testEmailWithEnv = async () => {
  try {
    console.log('🔧 Environment Variables Check:');
    console.log('SMTP_USER:', process.env.SMTP_USER);
    console.log('SMTP_PASS:', process.env.SMTP_PASS ? '***' + process.env.SMTP_PASS.slice(-4) : 'undefined');
    console.log('EMAIL_FROM_ADDRESS:', process.env.EMAIL_FROM_ADDRESS);
    console.log('EMAIL_FROM_NAME:', process.env.EMAIL_FROM_NAME);
    
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log('❌ Email credentials not found in environment variables');
      return;
    }
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');
    
    // Test with the existing registration
    const registrationId = '68cbb44ae3e3ad4dd01d479b';
    console.log(`\n📧 Testing registration email for: ${registrationId}`);
    
    // Test confirmation email
    console.log('\n🎉 Testing CONFIRMATION email...');
    const confirmResult = await sendRegistrationNotification(registrationId, 'registration_confirmed');
    console.log('Confirmation result:', confirmResult);
    
    if (confirmResult.success) {
      console.log('✅ Confirmation email sent successfully!');
    } else {
      console.log('❌ Confirmation email failed:', confirmResult.error);
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas');
  }
};

testEmailWithEnv();
