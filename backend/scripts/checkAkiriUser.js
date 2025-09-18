import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ay-rwanda');
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// User schema (simplified)
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
  isActive: Boolean
});

const User = mongoose.model('User', userSchema);

const checkAkiriUser = async () => {
  try {
    await connectDB();
    
    console.log('🔍 Checking all users with email containing "bwengepro":');
    
    // Find all users with email containing bwengepro
    const users = await User.find({ 
      email: { $regex: /bwengepro/i } 
    });
    
    console.log(`Found ${users.length} users:`);
    users.forEach((user, index) => {
      console.log(`${index + 1}. Name: ${user.name}`);
      console.log(`   Email: "${user.email}"`);
      console.log(`   Email length: ${user.email.length}`);
      console.log(`   Email toLowerCase(): "${user.email.toLowerCase()}"`);
      console.log(`   Role: ${user.role}`);
      console.log(`   isActive: ${user.isActive}`);
      console.log(`   Password hash: ${user.password.substring(0, 20)}...`);
      console.log('---');
    });
    
    // Test the exact lookup used in login
    console.log('\n🧪 Testing exact login lookup:');
    const testEmail = 'bwengepro@gmail.com';
    const user = await User.findOne({ email: testEmail.toLowerCase() });
    console.log(`User.findOne({ email: "${testEmail.toLowerCase()}" }):`, user ? 'FOUND' : 'NOT FOUND');
    
    if (user) {
      console.log('User details:', {
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive
      });
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

checkAkiriUser();
