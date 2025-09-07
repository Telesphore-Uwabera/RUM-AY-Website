import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const createAdminUser = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ role: 'admin' });
    
    if (existingAdmin) {
      console.log('Admin user already exists:', existingAdmin.email);
      return;
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('91073@Tecy', 12);
    
    const adminUser = new User({
      firstName: 'Telesphore',
      lastName: 'Uwabera',
      email: 'telesphore91073@gmail.com',
      password: hashedPassword,
      role: 'admin',
      club: 'None',
      isActive: true,
      isVerified: true
    });

    await adminUser.save();
    console.log('Admin user created successfully:', adminUser.email);
    
  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

createAdminUser();