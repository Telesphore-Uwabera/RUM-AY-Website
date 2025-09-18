import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const testLoginDebug = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const testEmail = 'telesphore91073@gmail.com';
    const testPassword = '91073@Tecy';

    console.log(`\n🔍 Testing login for: ${testEmail}`);
    console.log('=====================================');
    
    // Test 1: Find user with exact email
    console.log('\n1. Testing exact email match:');
    const userExact = await User.findOne({ email: testEmail });
    console.log('Result:', userExact ? '✅ Found' : '❌ Not found');
    if (userExact) {
      console.log('User details:', {
        name: userExact.name,
        email: userExact.email,
        role: userExact.role,
        isActive: userExact.isActive
      });
    }

    // Test 2: Find user with lowercase email
    console.log('\n2. Testing lowercase email match:');
    const userLower = await User.findOne({ email: testEmail.toLowerCase() });
    console.log('Result:', userLower ? '✅ Found' : '❌ Not found');
    if (userLower) {
      console.log('User details:', {
        name: userLower.name,
        email: userLower.email,
        role: userLower.role,
        isActive: userLower.isActive
      });
    }

    // Test 3: Find all users with similar emails
    console.log('\n3. Testing partial email match:');
    const userPartial = await User.findOne({ email: { $regex: 'telesphore', $options: 'i' } });
    console.log('Result:', userPartial ? '✅ Found' : '❌ Not found');
    if (userPartial) {
      console.log('User details:', {
        name: userPartial.name,
        email: userPartial.email,
        role: userPartial.role,
        isActive: userPartial.isActive
      });
    }

    // Test 4: List all emails in database
    console.log('\n4. All emails in database:');
    const allUsers = await User.find({}).select('email');
    allUsers.forEach(user => {
      console.log(`   - "${user.email}"`);
    });

    // Test 5: Password verification
    if (userExact) {
      console.log('\n5. Testing password verification:');
      const isPasswordValid = await userExact.comparePassword(testPassword);
      console.log('Password valid:', isPasswordValid ? '✅ Yes' : '❌ No');
    }
    
  } catch (error) {
    console.error('Error in test:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
};

testLoginDebug();
