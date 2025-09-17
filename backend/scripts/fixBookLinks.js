import mongoose from 'mongoose';
import Book from '../models/Book.js';
import { uploadToCloudinary } from '../config/cloudinary.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables
import dotenv from 'dotenv';
dotenv.config();

const fixBookLinks = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Find all books that have Cloudinary URLs but are failing
    const books = await Book.find({
      fileUrl: { $exists: true, $ne: null },
      filePublicId: { $exists: true, $ne: null }
    });

    console.log(`Found ${books.length} books to check`);

    for (const book of books) {
      console.log(`\n📖 Processing book: ${book.title}`);
      console.log(`   ID: ${book._id}`);
      console.log(`   Current fileUrl: ${book.fileUrl}`);
      console.log(`   Current publicId: ${book.filePublicId}`);

      // Check if the current Cloudinary URL is accessible
      try {
        const response = await fetch(book.fileUrl);
        if (response.ok) {
          console.log(`   ✅ Current URL is accessible (${response.status})`);
          continue; // Skip this book if it's already working
        } else {
          console.log(`   ❌ Current URL failed (${response.status})`);
        }
      } catch (error) {
        console.log(`   ❌ Current URL error: ${error.message}`);
      }

      // Try to fix the URL by converting to raw format
      let fixedUrl = book.fileUrl;
      if (fixedUrl.includes('cloudinary.com') && book.fileFormat === 'pdf') {
        // Convert from image/upload to raw/upload
        fixedUrl = fixedUrl.replace('/image/upload/', '/raw/upload/');
        if (!/\.pdf$/i.test(fixedUrl)) {
          fixedUrl = `${fixedUrl}.pdf`;
        }
        
        console.log(`   🔄 Trying fixed URL: ${fixedUrl}`);
        
        try {
          const testResponse = await fetch(fixedUrl);
          if (testResponse.ok) {
            console.log(`   ✅ Fixed URL works! Updating database...`);
            
            // Update the book with the fixed URL
            book.fileUrl = fixedUrl;
            await book.save();
            
            console.log(`   ✅ Book updated successfully`);
            continue;
          } else {
            console.log(`   ❌ Fixed URL also failed (${testResponse.status})`);
          }
        } catch (error) {
          console.log(`   ❌ Fixed URL error: ${error.message}`);
        }
      }

      // If we can't fix the URL, try to re-upload from Cloudinary
      console.log(`   🔄 Attempting to re-upload from Cloudinary...`);
      
      try {
        // Download the file from the current Cloudinary URL
        const downloadResponse = await fetch(book.fileUrl);
        if (downloadResponse.ok) {
          const fileBuffer = await downloadResponse.arrayBuffer();
          
          // Re-upload with correct settings (raw type)
          const reuploadResult = await uploadToCloudinary(
            Buffer.from(fileBuffer), 
            'ay-rwanda/books'
          );
          
          console.log(`   ✅ Re-uploaded successfully: ${reuploadResult.secure_url}`);
          
          // Update the book with new URLs
          book.fileUrl = reuploadResult.secure_url;
          book.filePublicId = reuploadResult.public_id;
          await book.save();
          
          console.log(`   ✅ Book updated with new Cloudinary URLs`);
        } else {
          console.log(`   ❌ Could not download from current URL (${downloadResponse.status})`);
        }
      } catch (error) {
        console.log(`   ❌ Re-upload failed: ${error.message}`);
      }
    }

    console.log('\n✅ Book link fixing completed');

  } catch (error) {
    console.error('❌ Error fixing book links:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the script
fixBookLinks();
