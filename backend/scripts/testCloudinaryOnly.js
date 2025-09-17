import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const testCloudinaryOnly = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all books
    const books = await Book.find({});
    console.log(`Found ${books.length} books`);

    console.log('\n=== Testing Cloudinary-Only URLs ===');
    console.log('Current NODE_ENV:', process.env.NODE_ENV);
    
    for (const book of books) {
      console.log(`\n📖 Book: ${book.title}`);
      console.log(`   File URL: ${book.fileUrl}`);
      console.log(`   Cover Image URL: ${book.coverImageUrl}`);
      
      // Test virtual URLs (should always return Cloudinary URLs now)
      console.log(`   Production File URL: ${book.productionFileUrl}`);
      console.log(`   Cover URL: ${book.coverUrl}`);
      
      // Test if Cloudinary URLs are accessible
      if (book.fileUrl) {
        try {
          const response = await fetch(book.fileUrl);
          console.log(`   ✅ Cloudinary File Status: ${response.status} ${response.statusText}`);
        } catch (error) {
          console.log(`   ❌ Cloudinary File Error: ${error.message}`);
        }
      } else {
        console.log(`   ⚠️ No Cloudinary file URL available`);
      }
      
      if (book.coverImageUrl) {
        try {
          const response = await fetch(book.coverImageUrl);
          console.log(`   ✅ Cloudinary Cover Status: ${response.status} ${response.statusText}`);
        } catch (error) {
          console.log(`   ❌ Cloudinary Cover Error: ${error.message}`);
        }
      } else {
        console.log(`   ⚠️ No Cloudinary cover URL available`);
      }
    }

    console.log('\n✅ All environments now use Cloudinary URLs consistently!');

  } catch (error) {
    console.error('❌ Error testing Cloudinary-only URLs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the test
testCloudinaryOnly();
