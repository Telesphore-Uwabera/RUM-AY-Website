import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const checkUsers = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get all users
    const users = await User.find({}).select('name email role isActive createdAt');
    
    console.log('\n📋 All Users in Database:');
    console.log('================================');
    
    if (users.length === 0) {
      console.log('❌ No users found in database!');
    } else {
      for (const user of users) {
        console.log(`\n👤 ${user.name}`);
        console.log(`   Email: ${user.email}`);
        console.log(`   Role: ${user.role}`);
        console.log(`   Active: ${user.isActive}`);
        console.log(`   Created: ${user.createdAt}`);
      }
    }

    // Test specific emails
    console.log('\n🔍 Testing Specific Emails:');
    console.log('============================');
    
    const testEmails = [
      'telesphore91073@gmail.com',
      'rukundoisaie@yahoo.fr',
      'manizabayopatience08@gmail.com'
    ];

    for (const email of testEmails) {
      const user = await User.findOne({ email });
      console.log(`${email}: ${user ? '✅ Found' : '❌ Not found'}`);
      if (user) {
        console.log(`   Name: ${user.name}, Role: ${user.role}, Active: ${user.isActive}`);
      }
    }
    
  } catch (error) {
    console.error('Error checking users:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
};

checkUsers();
