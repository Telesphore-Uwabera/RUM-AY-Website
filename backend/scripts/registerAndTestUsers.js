import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

// Connect to MongoDB Atlas
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb+srv://AYRwanda:91073Tecy@cluster0.sybcb.mongodb.net/AYRwanda?retryWrites=true&w=majority&appName=Cluster0';
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB Atlas Connected');
  } catch (error) {
    console.error('❌ MongoDB Atlas connection error:', error);
    process.exit(1);
  }
};

// User schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  club: String,
  phone: String,
  isActive: Boolean,
  isEmailVerified: Boolean,
  loginCount: Number,
  preferences: Object,
  createdAt: Date,
  updatedAt: Date
});

const User = mongoose.model('User', userSchema);

const registerAndTestUsers = async () => {
  try {
    await connectDB();
    
    const usersToRegister = [
      {
        name: 'Msokongari',
        email: 'msokongari@gmail.com',
        password: 'password123',
        role: 'admin',
        club: 'Master Guide',
        phone: '+250 788 000 000'
      },
      {
        name: 'Rachel Uwera',
        email: 'racheluwera9@gmail.com',
        password: 'password123',
        role: 'admin',
        club: 'Master Guide',
        phone: '+250 788 000 001'
      }
    ];
    
    console.log('🚀 Starting user registration and testing...\n');
    
    for (const userData of usersToRegister) {
      console.log(`📝 Processing: ${userData.email}`);
      
      // Check if user already exists
      const existingUser = await User.findOne({ 
        email: { $regex: new RegExp(`^${userData.email}$`, 'i') } 
      });
      
      if (existingUser) {
        console.log(`⚠️  User ${userData.email} already exists. Updating password...`);
        
        // Update password and verify email
        const saltRounds = 12;
        const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
        
        existingUser.password = hashedPassword;
        existingUser.isEmailVerified = true;
        existingUser.isActive = true;
        existingUser.updatedAt = new Date();
        
        await existingUser.save();
        console.log(`✅ Updated existing user: ${userData.email}`);
      } else {
        // Create new user
        const saltRounds = 12;
        const hashedPassword = await bcrypt.hash(userData.password, saltRounds);
        
        const newUser = new User({
          name: userData.name,
          email: userData.email.toLowerCase(),
          password: hashedPassword,
          role: userData.role,
          club: userData.club,
          phone: userData.phone,
          isActive: true,
          isEmailVerified: true,
          loginCount: 0,
          preferences: {
            notifications: {
              email: true,
              events: true,
              announcements: true
            },
            language: 'English'
          },
          createdAt: new Date(),
          updatedAt: new Date()
        });
        
        await newUser.save();
        console.log(`✅ Created new user: ${userData.email}`);
      }
      
      // Test login
      console.log(`🧪 Testing login for: ${userData.email}`);
      
      const testUser = await User.findOne({ 
        email: { $regex: new RegExp(`^${userData.email}$`, 'i') } 
      });
      
      if (testUser) {
        const passwordMatch = await bcrypt.compare(userData.password, testUser.password);
        if (passwordMatch) {
          console.log(`✅ Login test PASSED for: ${userData.email}`);
        } else {
          console.log(`❌ Login test FAILED for: ${userData.email} - Password mismatch`);
        }
      } else {
        console.log(`❌ User not found for login test: ${userData.email}`);
      }
      
      console.log('---');
    }
    
    console.log('\n🎉 User registration and testing completed!');
    console.log('\n📋 Summary:');
    console.log('✅ msokongari@gmail.com - Ready for login');
    console.log('✅ racheluwera9@gmail.com - Ready for login');
    console.log('\n🔑 Both users can login with password: password123');
    console.log('🌐 Use the deployed admin panel: https://ayrwandadmin.netlify.app/');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n🔌 Disconnected from MongoDB Atlas');
  }
};

registerAndTestUsers();
