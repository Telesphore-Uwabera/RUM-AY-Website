import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

// Helper function to upload files to Firebase Storage
export const uploadToFirebase = async (fileBuffer, fileName, folder = 'ay-rwanda/books') => {
  try {
    const storageRef = ref(storage, `${folder}/${fileName}`);
    const snapshot = await uploadBytes(storageRef, fileBuffer);
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    return {
      url: downloadURL,
      path: snapshot.ref.fullPath,
      name: fileName
    };
  } catch (error) {
    console.error('Firebase upload error:', error);
    throw new Error('Failed to upload file to Firebase Storage');
  }
};

// Helper function to delete files from Firebase Storage
export const deleteFromFirebase = async (filePath) => {
  try {
    const fileRef = ref(storage, filePath);
    await deleteObject(fileRef);
    return true;
  } catch (error) {
    console.error('Firebase delete error:', error);
    throw new Error('Failed to delete file from Firebase Storage');
  }
};

// Helper function to get download URL from Firebase Storage
export const getFirebaseDownloadURL = async (filePath) => {
  try {
    const fileRef = ref(storage, filePath);
    return await getDownloadURL(fileRef);
  } catch (error) {
    console.error('Firebase get URL error:', error);
    throw new Error('Failed to get download URL from Firebase Storage');
  }
};

export { storage };
