import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

const testVerseCreation = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');
    
    const Verse = mongoose.model('Verse', new mongoose.Schema({
      reference: String,
      text: String,
      version: String,
      book: String,
      chapter: Number,
      verse: String,
      category: String,
      theme: String,
      tags: [String],
      isActive: Boolean,
      isFeatured: Boolean,
      createdBy: mongoose.Schema.Types.ObjectId,
      updatedBy: mongoose.Schema.Types.ObjectId
    }));
    
    // Test verse data
    const verseData = {
      reference: "Yohana 3:16",
      text: "Kuko Imana yakunze abari,mu isi cyane byatumye itanga umwana wayo w'ikinenge kugira ngo umwizera wese atarimbuka ahubwo ahabwe ubugingo buhoraho",
      version: "Kinyarwanda",
      book: "Yohana",
      chapter: 3,
      verse: "16",
      category: "Love",
      theme: "God's Love",
      tags: ["love"],
      isActive: true,
      isFeatured: false,
      createdBy: new mongoose.Types.ObjectId('68c2aa33109a701f11799042') // Admin user ID
    };
    
    console.log('📖 Testing verse creation...');
    console.log('Verse data:', verseData);
    
    // Check if verse already exists
    const existingVerse = await Verse.findOne({ reference: verseData.reference });
    if (existingVerse) {
      console.log('ℹ️ Verse already exists, updating...');
      Object.assign(existingVerse, verseData);
      existingVerse.updatedBy = new mongoose.Types.ObjectId('68c2aa33109a701f11799042');
      await existingVerse.save();
      console.log('✅ Verse updated successfully!');
    } else {
      console.log('➕ Creating new verse...');
      const verse = new Verse(verseData);
      await verse.save();
      console.log('✅ Verse created successfully!');
    }
    
    console.log('🎉 Verse creation test completed!');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error('Stack:', error.stack);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB Atlas');
  }
};

testVerseCreation();
