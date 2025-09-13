import mongoose from 'mongoose';

// Migration to drop problematic text index
export const migrateDatabase = async () => {
  try {
    const db = mongoose.connection.db;
    const collection = db.collection('books');
    
    // List all indexes
    const indexes = await collection.indexes();
    console.log('📋 Current indexes:', indexes.map(idx => idx.name));
    
    // Find and drop text index if it exists
    const textIndex = indexes.find(idx => idx.textIndexVersion !== undefined);
    if (textIndex) {
      console.log('🔍 Found problematic text index:', textIndex.name);
      try {
        await collection.dropIndex(textIndex.name);
        console.log('✅ Text index dropped successfully');
      } catch (error) {
        console.log('⚠️ Could not drop text index (might already be dropped):', error.message);
      }
    } else {
      console.log('ℹ️ No text index found - database is clean');
    }
    
    console.log('✅ Database migration completed');
  } catch (error) {
    console.error('❌ Database migration error:', error);
  }
};
