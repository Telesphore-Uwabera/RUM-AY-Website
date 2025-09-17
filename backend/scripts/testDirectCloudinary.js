import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const testDirectCloudinary = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find the book that's failing
    const book = await Book.findOne({});
    
    if (!book) {
      console.log('No books found');
      return;
    }

    console.log(`\n📖 Testing book: ${book.title}`);
    console.log(`   File URL: ${book.fileUrl}`);
    console.log(`   File Format: ${book.fileFormat}`);
    console.log(`   Public ID: ${book.filePublicId}`);

    // Test the URL processing logic
    let fileUrl = book.fileUrl;
    
    if (fileUrl.includes('cloudinary.com')) {
      // Remove any existing query parameters
      fileUrl = fileUrl.split('?')[0];
      
      // For PDFs, ensure we're using raw upload (but don't modify if already correct)
      if (book.fileFormat === 'pdf' && fileUrl.includes('/image/upload/')) {
        fileUrl = fileUrl.replace('/image/upload/', '/raw/upload/');
      }
      
      console.log(`   Processed URL: ${fileUrl}`);
    }

    // Test if the URL is accessible
    console.log('\n🔍 Testing URL accessibility...');
    try {
      const response = await fetch(fileUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });
      
      console.log(`   Status: ${response.status} ${response.statusText}`);
      console.log(`   Content-Type: ${response.headers.get('content-type')}`);
      console.log(`   Content-Length: ${response.headers.get('content-length')}`);
      
      if (response.ok) {
        console.log('   ✅ URL is accessible!');
      } else {
        console.log('   ❌ URL is not accessible');
      }
    } catch (error) {
      console.log(`   ❌ Error: ${error.message}`);
    }

  } catch (error) {
    console.error('❌ Error testing direct Cloudinary:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the test
testDirectCloudinary();
