import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ay-rwanda');
    console.log(`📚 MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Drop text index from books collection
const dropTextIndex = async () => {
  try {
    const db = mongoose.connection.db;
    const collection = db.collection('books');
    
    // List all indexes
    const indexes = await collection.indexes();
    console.log('Current indexes:', indexes.map(idx => idx.name));
    
    // Find and drop text index
    const textIndex = indexes.find(idx => idx.textIndexVersion !== undefined);
    if (textIndex) {
      console.log('Found text index:', textIndex.name);
      await collection.dropIndex(textIndex.name);
      console.log('✅ Text index dropped successfully');
    } else {
      console.log('ℹ️ No text index found');
    }
    
    // List indexes after dropping
    const newIndexes = await collection.indexes();
    console.log('Indexes after cleanup:', newIndexes.map(idx => idx.name));
    
  } catch (error) {
    console.error('❌ Error dropping text index:', error);
  }
};

// Main execution
const main = async () => {
  await connectDB();
  await dropTextIndex();
  process.exit(0);
};

main().catch(console.error);
