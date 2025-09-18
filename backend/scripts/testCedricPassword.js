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

// User schema (simplified)
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  isActive: Boolean,
  isEmailVerified: Boolean
});

const User = mongoose.model('User', userSchema);

const testCedricPassword = async () => {
  try {
    await connectDB();
    
    const email = 'cedricashimwe@gmail.com';
    const testPassword = 'password123';
    
    console.log(`🔍 Testing password for: ${email}`);
    
    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      console.log('❌ User not found');
      return;
    }
    
    console.log('✅ User found:', {
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      isEmailVerified: user.isEmailVerified,
      loginCount: user.loginCount
    });
    
    console.log(`🔑 Testing password: "${testPassword}"`);
    console.log(`🔐 Stored hash: ${user.password.substring(0, 30)}...`);
    
    // Test password comparison
    const isMatch = await bcrypt.compare(testPassword, user.password);
    console.log(`✅ Password match: ${isMatch}`);
    
    if (isMatch) {
      console.log('🎉 Password is correct!');
    } else {
      console.log('❌ Password is incorrect');
      
      // Let's test some common variations
      const variations = ['Password123', 'PASSWORD123', 'password 123', 'password123!', 'cedric123', 'admin123'];
      console.log('\n🧪 Testing common variations:');
      for (const variation of variations) {
        const match = await bcrypt.compare(variation, user.password);
        console.log(`"${variation}": ${match ? '✅ MATCH' : '❌ No match'}`);
      }
      
      // Reset password to password123
      console.log('\n🔧 Resetting password to password123...');
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(testPassword, saltRounds);
      user.password = hashedPassword;
      user.isEmailVerified = true; // Also verify email
      await user.save();
      console.log('✅ Password reset successfully');
      console.log('✅ Email verified successfully');
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas');
  }
};

testCedricPassword();
