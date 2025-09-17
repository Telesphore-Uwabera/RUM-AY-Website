import mongoose from 'mongoose';
import Book from '../models/Book.js';
import { deleteFromCloudinary } from '../config/cloudinary.js';
import dotenv from 'dotenv';

dotenv.config();

const deleteProblematicBook = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find the specific problematic book
    const bookId = '68c9d19af8187b9905142987';
    const book = await Book.findById(bookId);
    
    if (!book) {
      console.log('Book not found with ID:', bookId);
      return;
    }

    console.log('Found book:', book.title);
    console.log('File URL:', book.fileUrl);
    console.log('Public ID:', book.filePublicId);

    // Try to delete from Cloudinary first
    if (book.filePublicId) {
      try {
        const deleteResult = await deleteFromCloudinary(book.filePublicId);
        console.log('Cloudinary delete result:', deleteResult);
      } catch (error) {
        console.log('Cloudinary delete error (expected if file is already gone):', error.message);
      }
    }

    // Delete cover image from Cloudinary if it exists
    if (book.coverImagePublicId) {
      try {
        const coverDeleteResult = await deleteFromCloudinary(book.coverImagePublicId);
        console.log('Cover image delete result:', coverDeleteResult);
      } catch (error) {
        console.log('Cover image delete error:', error.message);
      }
    }

    // Delete the book from database
    await Book.findByIdAndDelete(bookId);
    console.log('✅ Book deleted from database');

    console.log('\n📝 Next steps:');
    console.log('1. Go to the admin panel');
    console.log('2. Re-upload the book "Umunsi Mpuzamahanga Wahariwe Abarondabukanda 2025"');
    console.log('3. The new upload will use the correct Cloudinary settings (raw type)');
    console.log('4. The book should then work properly on the frontend');

  } catch (error) {
    console.error('❌ Error deleting book:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
deleteProblematicBook();
