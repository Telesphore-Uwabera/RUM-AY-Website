import mongoose from 'mongoose';
import Book from '../models/Book.js';
import { uploadToCloudinary } from '../config/cloudinary.js';
import dotenv from 'dotenv';

dotenv.config();

const testBookUpload = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create a simple test PDF buffer (minimal PDF content)
    const testPdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj

4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
72 720 Td
(Test PDF) Tj
ET
endstream
endobj

xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000206 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
299
%%EOF`;

    const testPdfBuffer = Buffer.from(testPdfContent, 'utf8');

    console.log('Testing Cloudinary upload with raw resource type...');

    // Test upload to Cloudinary with raw type
    const uploadResult = await uploadToCloudinary(testPdfBuffer, 'ay-rwanda/books');
    
    console.log('✅ Upload successful!');
    console.log('Public ID:', uploadResult.public_id);
    console.log('Secure URL:', uploadResult.secure_url);
    console.log('Format:', uploadResult.format);
    console.log('Bytes:', uploadResult.bytes);

    // Test if the URL is accessible
    console.log('\nTesting URL accessibility...');
    const response = await fetch(uploadResult.secure_url);
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (response.ok) {
      console.log('✅ URL is accessible!');
      
      // Test the URL conversion logic
      let testUrl = uploadResult.secure_url;
      if (testUrl.includes('cloudinary.com')) {
        testUrl = testUrl.replace('/image/upload/', '/raw/upload/');
        console.log('Converted URL:', testUrl);
        
        const convertedResponse = await fetch(testUrl);
        console.log('Converted URL status:', convertedResponse.status);
        
        if (convertedResponse.ok) {
          console.log('✅ URL conversion works!');
        } else {
          console.log('❌ URL conversion failed');
        }
      }
    } else {
      console.log('❌ URL is not accessible');
    }

    // Clean up - delete the test file
    console.log('\nCleaning up test file...');
    try {
      const { deleteFromCloudinary } = await import('../config/cloudinary.js');
      const deleteResult = await deleteFromCloudinary(uploadResult.public_id);
      console.log('Delete result:', deleteResult);
    } catch (error) {
      console.log('Delete error (non-critical):', error.message);
    }

  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the test
testBookUpload();
