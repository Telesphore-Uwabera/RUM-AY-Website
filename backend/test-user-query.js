import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const testUserQuery = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const users = await User.find({ 
      createdAt: { $gte: sevenDaysAgo },
      isActive: true 
    })
      .sort({ createdAt: -1 })
      .limit(10);
    
    console.log('Users found:', users.length);
    console.log('First user:', users[0]);
    
    if (users[0]) {
      console.log('User _id:', users[0]._id);
      console.log('User name:', users[0].name);
    }
    
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testUserQuery();
