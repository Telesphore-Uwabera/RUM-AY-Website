import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

// Helper function to upload files to Cloudinary
export const uploadToCloudinary = async (fileBuffer, folder = 'ay-rwanda', options = {}) => {
  try {
    // Determine resource type based on folder or file type
    let resourceType = 'auto';
    if (folder.includes('books')) {
      resourceType = 'auto'; // Let Cloudinary auto-detect PDFs for proper thumbnails
    } else if (folder.includes('covers') || folder.includes('images') || folder.includes('devotions') || folder.includes('events') || folder.includes('news')) {
      resourceType = 'image'; // For images
    }

    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: folder,
          resource_type: resourceType, // Use determined resource type
          quality: resourceType === 'image' ? 'auto' : undefined, // Only optimize images
          fetch_format: resourceType === 'image' ? 'auto' : undefined, // Only optimize images
          // For PDFs, add specific options to ensure proper handling
          ...(folder.includes('books') && {
            // Remove flags: 'attachment' to allow direct viewing in browser
            // PDFs will be publicly accessible for online reading
          }),
          ...options
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve({
              public_id: result.public_id,
              secure_url: result.secure_url,
              format: result.format,
              bytes: result.bytes,
              width: result.width,
              height: result.height
            });
          }
        }
      ).end(fileBuffer);
    });
    
    return result;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error('Failed to upload file to Cloudinary');
  }
};

// Helper function to delete files from Cloudinary
export const deleteFromCloudinary = async (publicId) => {
  try {
    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    throw new Error('Failed to delete file from Cloudinary');
  }
};

// Helper function to generate optimized image URL
export const getOptimizedImageUrl = (publicId, options = {}) => {
  const defaultOptions = {
    quality: 'auto',
    fetch_format: 'auto',
    width: 'auto',
    height: 'auto'
  };
  
  return cloudinary.url(publicId, { ...defaultOptions, ...options });
};

export default cloudinary;
