import fetch from 'node-fetch';
import mongoose from 'mongoose';
import Book from '../models/Book.js';

const testLocalStreaming = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get the book
    const book = await Book.findById('68cacbcf60bca114626666b0');
    if (!book) {
      console.log('❌ Book not found');
      return;
    }

    console.log('📖 Testing book:', book.title);
    console.log('   File URL:', book.fileUrl);

    // Test the streaming endpoint locally
    const localEndpoint = `http://localhost:5000/api/library/${book._id}/stream`;
    console.log('🔍 Testing local endpoint:', localEndpoint);

    const response = await fetch(localEndpoint);
    console.log('   Status:', response.status);
    console.log('   Content-Type:', response.headers.get('content-type'));
    console.log('   Content-Length:', response.headers.get('content-length'));

    if (response.ok) {
      console.log('✅ Local streaming endpoint works!');
    } else {
      const errorText = await response.text();
      console.log('❌ Local streaming failed:', errorText);
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

testLocalStreaming();
