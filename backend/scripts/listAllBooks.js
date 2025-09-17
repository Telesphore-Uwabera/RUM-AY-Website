import mongoose from 'mongoose';
import Book from '../models/Book.js';
import dotenv from 'dotenv';

dotenv.config();

const listAllBooks = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all books
    const books = await Book.find({});
    console.log(`Found ${books.length} books:`);

    books.forEach((book, index) => {
      console.log(`\n${index + 1}. Book ID: ${book._id}`);
      console.log(`   Title: ${book.title}`);
      console.log(`   Author: ${book.author}`);
      console.log(`   File URL: ${book.fileUrl}`);
      console.log(`   Cover URL: ${book.coverImageUrl}`);
      console.log(`   Created: ${book.createdAt}`);
    });

  } catch (error) {
    console.error('❌ Error listing books:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
listAllBooks();
