import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const debugBook = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find the specific book that's failing
    const bookId = '68cac688551020df82617a19'; // From the error URL
    const book = await Book.findById(bookId);
    
    if (!book) {
      console.log('Book not found with ID:', bookId);
      return;
    }

    console.log('Book found:');
    console.log('Title:', book.title);
    console.log('Author:', book.author);
    console.log('File URL:', book.fileUrl);
    console.log('Local File URL:', book.localFileUrl);
    console.log('File Public ID:', book.filePublicId);
    console.log('File Format:', book.fileFormat);
    console.log('File Size:', book.fileSize);
    console.log('Cover Image URL:', book.coverImageUrl);
    console.log('Local Cover URL:', book.localCoverUrl);
    console.log('Created At:', book.createdAt);
    console.log('Updated At:', book.updatedAt);

    // Check if fileUrl is accessible
    if (book.fileUrl) {
      try {
        const response = await fetch(book.fileUrl);
        console.log('File URL Status:', response.status, response.statusText);
        if (!response.ok) {
          console.log('File URL is not accessible');
        }
      } catch (error) {
        console.log('Error checking file URL:', error.message);
      }
    } else {
      console.log('No file URL found');
    }

    // Check if local file exists
    if (book.localFileUrl) {
      const filename = book.localFileUrl.split('/').pop();
      const localPath = `./public/books/${filename}`;
      const fs = await import('fs');
      const exists = fs.existsSync(localPath);
      console.log('Local file exists:', exists, 'at', localPath);
    } else {
      console.log('No local file URL found');
    }

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

debugBook();
