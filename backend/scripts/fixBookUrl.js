import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const fixBookUrl = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find the specific book
    const bookId = '68cac688551020df82617a19';
    const book = await Book.findById(bookId);
    
    if (!book) {
      console.log('Book not found with ID:', bookId);
      return;
    }

    console.log('Found book:', book.title);
    console.log('Current fileUrl:', book.fileUrl);

    // Test the current URL
    try {
      const response = await fetch(book.fileUrl);
      console.log('Current URL status:', response.status);
      
      if (response.ok) {
        console.log('✅ Current URL is working!');
        
        console.log('✅ Current URL is working! No changes needed.');
        return;
      }
    } catch (error) {
      console.log('Current URL error:', error.message);
    }

    // Try adding .pdf extension to the URL
    const fixedUrl = `${book.fileUrl}.pdf`;
    console.log('Trying fixed URL:', fixedUrl);
    
    try {
      const response = await fetch(fixedUrl);
      console.log('Fixed URL status:', response.status);
      
      if (response.ok) {
        console.log('✅ Fixed URL works! Updating database...');
        
        // Update the book with the fixed URL
        book.fileUrl = fixedUrl;
        await book.save();
        
        console.log('✅ Book URL updated successfully');
        console.log('New fileUrl:', book.fileUrl);
      } else {
        console.log('❌ Fixed URL also failed');
      }
    } catch (error) {
      console.log('Fixed URL error:', error.message);
    }

  } catch (error) {
    console.error('❌ Error fixing book URL:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
fixBookUrl();
