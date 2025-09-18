import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

const testUserCreation = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');
    
    const User = mongoose.model('User', new mongoose.Schema({
      name: String,
      email: String,
      password: String,
      role: String,
      club: String,
      phone: String,
      isActive: Boolean,
      isEmailVerified: Boolean,
      createdAt: Date
    }));
    
    // Test user data
    const testUser = {
      name: 'Test User',
      email: 'testuser@example.com',
      password: await bcrypt.hash('password123', 12),
      role: 'leader',
      club: 'Master Guide',
      phone: '+250788123456',
      isActive: true,
      isEmailVerified: true,
      createdAt: new Date()
    };
    
    // Check if user exists
    const existingUser = await User.findOne({ email: testUser.email });
    if (existingUser) {
      console.log('ℹ️ Test user already exists, updating...');
      await User.updateOne({ email: testUser.email }, testUser);
    } else {
      console.log('➕ Creating test user...');
      await User.create(testUser);
    }
    
    console.log('✅ Test user ready for testing!');
    console.log('📧 Email: testuser@example.com');
    console.log('🔑 Password: password123');
    console.log('🎯 Role: Leader (same as Admin)');
    console.log('✅ Email Verified: true');
    console.log('✅ Account Active: true');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas');
  }
};

testUserCreation();
