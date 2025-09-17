import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const testEnvironmentUrls = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all books
    const books = await Book.find({});
    console.log(`Found ${books.length} books`);

    console.log('\n=== Testing URL Generation ===');
    console.log('Current NODE_ENV:', process.env.NODE_ENV);
    
    for (const book of books) {
      console.log(`\n📖 Book: ${book.title}`);
      console.log(`   File URL: ${book.fileUrl}`);
      console.log(`   Local File URL: ${book.localFileUrl}`);
      console.log(`   Cover Image URL: ${book.coverImageUrl}`);
      console.log(`   Local Cover URL: ${book.localCoverUrl}`);
      
      // Test virtual URLs
      console.log(`   Production File URL: ${book.productionFileUrl}`);
      console.log(`   Cover URL: ${book.coverUrl}`);
      
      // Test if Cloudinary URL is accessible
      if (book.fileUrl) {
        try {
          const response = await fetch(book.fileUrl);
          console.log(`   Cloudinary File Status: ${response.status} ${response.statusText}`);
        } catch (error) {
          console.log(`   Cloudinary File Error: ${error.message}`);
        }
      }
      
      if (book.coverImageUrl) {
        try {
          const response = await fetch(book.coverImageUrl);
          console.log(`   Cloudinary Cover Status: ${response.status} ${response.statusText}`);
        } catch (error) {
          console.log(`   Cloudinary Cover Error: ${error.message}`);
        }
      }
    }

  } catch (error) {
    console.error('❌ Error testing URLs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the test
testEnvironmentUrls();
