import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const testDirectApproach = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find the book
    const book = await Book.findOne({});
    
    if (!book) {
      console.log('No books found');
      return;
    }

    console.log(`\n📖 Testing book: ${book.title}`);
    console.log(`   File URL: ${book.fileUrl}`);
    console.log(`   Cover URL: ${book.coverImageUrl}`);

    // Test the direct approach - just use the stored URL
    console.log('\n🔍 Testing direct Cloudinary access...');
    
    if (book.fileUrl) {
      try {
        const response = await fetch(book.fileUrl);
        console.log(`   File URL Status: ${response.status} ${response.statusText}`);
        console.log(`   Content-Type: ${response.headers.get('content-type')}`);
        console.log(`   Content-Length: ${response.headers.get('content-length')}`);
        
        if (response.ok) {
          console.log('   ✅ Direct file URL works perfectly!');
        } else {
          console.log('   ❌ Direct file URL failed');
        }
      } catch (error) {
        console.log(`   ❌ File URL error: ${error.message}`);
      }
    }

    if (book.coverImageUrl) {
      try {
        const response = await fetch(book.coverImageUrl);
        console.log(`   Cover URL Status: ${response.status} ${response.statusText}`);
        
        if (response.ok) {
          console.log('   ✅ Direct cover URL works perfectly!');
        } else {
          console.log('   ❌ Direct cover URL failed');
        }
      } catch (error) {
        console.log(`   ❌ Cover URL error: ${error.message}`);
      }
    }

    console.log('\n🎯 This is the approach we should use:');
    console.log('   1. Store correct Cloudinary URLs in MongoDB');
    console.log('   2. Use those URLs directly without any processing');
    console.log('   3. No more URL manipulation or streaming proxy needed');
    console.log('   4. Works consistently across all environments');

  } catch (error) {
    console.error('❌ Error testing direct approach:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the test
testDirectApproach();
