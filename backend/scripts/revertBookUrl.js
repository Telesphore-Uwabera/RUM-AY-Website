import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const revertBookUrl = async () => {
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

    // Revert to the original URL without .pdf
    const originalUrl = book.fileUrl.replace('.pdf', '');
    console.log('Reverting to original URL:', originalUrl);
    
    // Test the original URL
    try {
      const response = await fetch(originalUrl);
      console.log('Original URL status:', response.status);
      
      if (response.ok) {
        console.log('✅ Original URL works! Reverting database...');
        
        // Update the book with the original URL
        book.fileUrl = originalUrl;
        await book.save();
        
        console.log('✅ Book URL reverted successfully');
        console.log('New fileUrl:', book.fileUrl);
      } else {
        console.log('❌ Original URL also failed');
      }
    } catch (error) {
      console.log('Original URL error:', error.message);
    }

  } catch (error) {
    console.error('❌ Error reverting book URL:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
revertBookUrl();
