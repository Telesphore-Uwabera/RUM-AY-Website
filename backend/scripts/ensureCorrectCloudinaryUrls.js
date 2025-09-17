import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const ensureCorrectCloudinaryUrls = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all books
    const books = await Book.find({});
    console.log(`Found ${books.length} books to check`);

    for (const book of books) {
      console.log(`\n📖 Processing book: ${book.title}`);
      console.log(`   Current fileUrl: ${book.fileUrl}`);
      console.log(`   Current coverImageUrl: ${book.coverImageUrl}`);

      let needsUpdate = false;
      let updatedBook = { ...book.toObject() };

      // Check and fix file URL
      if (book.fileUrl) {
        // Test the current URL
        try {
          const response = await fetch(book.fileUrl);
          if (response.ok) {
            console.log(`   ✅ File URL is working (${response.status})`);
          } else {
            console.log(`   ❌ File URL failed (${response.status})`);
            
            // Try to fix common issues
            let fixedUrl = book.fileUrl;
            
            // Remove .pdf extension if it was incorrectly added
            if (fixedUrl.endsWith('.pdf') && !fixedUrl.includes('.')) {
              fixedUrl = fixedUrl.replace('.pdf', '');
              console.log(`   🔄 Trying without .pdf: ${fixedUrl}`);
            }
            
            // Ensure it's using raw upload for PDFs
            if (book.fileFormat === 'pdf' && fixedUrl.includes('/image/upload/')) {
              fixedUrl = fixedUrl.replace('/image/upload/', '/raw/upload/');
              console.log(`   🔄 Converting to raw upload: ${fixedUrl}`);
            }
            
            // Test the fixed URL
            try {
              const testResponse = await fetch(fixedUrl);
              if (testResponse.ok) {
                console.log(`   ✅ Fixed file URL works!`);
                updatedBook.fileUrl = fixedUrl;
                needsUpdate = true;
              } else {
                console.log(`   ❌ Fixed file URL also failed (${testResponse.status})`);
              }
            } catch (error) {
              console.log(`   ❌ Fixed file URL error: ${error.message}`);
            }
          }
        } catch (error) {
          console.log(`   ❌ File URL error: ${error.message}`);
        }
      } else {
        console.log(`   ⚠️ No file URL found`);
      }

      // Check and fix cover image URL
      if (book.coverImageUrl) {
        try {
          const response = await fetch(book.coverImageUrl);
          if (response.ok) {
            console.log(`   ✅ Cover URL is working (${response.status})`);
          } else {
            console.log(`   ❌ Cover URL failed (${response.status})`);
            // Cover images are usually more stable, so we'll just log the issue
          }
        } catch (error) {
          console.log(`   ❌ Cover URL error: ${error.message}`);
        }
      } else {
        console.log(`   ⚠️ No cover URL found`);
      }

      // Update the book if needed
      if (needsUpdate) {
        try {
          await Book.findByIdAndUpdate(book._id, { fileUrl: updatedBook.fileUrl });
          console.log(`   ✅ Book updated successfully`);
        } catch (error) {
          console.log(`   ❌ Failed to update book: ${error.message}`);
        }
      } else {
        console.log(`   ✅ Book is already correct`);
      }
    }

    console.log('\n✅ Cloudinary URL verification completed');

  } catch (error) {
    console.error('❌ Error ensuring correct Cloudinary URLs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
ensureCorrectCloudinaryUrls();
