# Cloudinary Integration Documentation

This document explains how the RUM-AY Website integrates with Cloudinary for storing and managing images and files for devotions, libraries, news, and events.

## Overview

The application uses Cloudinary as the primary file storage service for:
- **Devotions**: Images for devotion content
- **Libraries**: Book files (PDFs, documents) and cover images
- **News**: Cover images and gallery images
- **Events**: Event images and documents

## Configuration

### Environment Variables

The following environment variables are required in your `.env` file:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Cloudinary Configuration

The Cloudinary configuration is centralized in `backend/config/cloudinary.js`:

```javascript
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});
```

## File Upload Process

### 1. Frontend Upload

The frontend uses FormData to send files along with other data:

```javascript
// Example: Creating a devotion with image
const formData = new FormData();
formData.append('title', 'Devotion Title');
formData.append('content', 'Devotion content...');
formData.append('image', imageFile); // File object

const response = await apiService.createDevotion(devotionData, imageFile);
```

### 2. Backend Processing

The backend processes uploads using multer middleware and the standardized Cloudinary helper:

```javascript
// Multer configuration
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// Upload to Cloudinary
const result = await uploadToCloudinary(file.buffer, 'ay-rwanda/devotions', {
  width: 800,
  height: 600,
  crop: 'fill',
  quality: 'auto'
});
```

### 3. Database Storage

The Cloudinary URLs and metadata are stored in MongoDB:

```javascript
// Example: Devotion model
images: [{
  url: String,        // Cloudinary secure URL
  publicId: String,   // Cloudinary public ID for deletion
  caption: String,    // Optional image caption
  isMain: Boolean     // Whether this is the main image
}]
```

## File Organization

Files are organized in Cloudinary with the following folder structure:

```
ay-rwanda/
├── devotions/     # Devotion images
├── news/          # News images
├── events/        # Event images and documents
├── books/         # Library book files (PDFs, etc.)
└── covers/        # Book cover images
```

## Image Optimization

All images are automatically optimized with:

- **Quality**: Auto (Cloudinary determines best quality)
- **Format**: Auto (WebP when supported, fallback to original)
- **Dimensions**: Resized based on content type:
  - Devotions: 800x600
  - News: 1200x675
  - Events: 800x600

## API Endpoints

### Devotions

- `POST /api/devotions` - Create devotion with image
- `PUT /api/devotions/:id` - Update devotion
- `DELETE /api/devotions/:id` - Delete devotion and images

### News

- `POST /api/news` - Create news with cover image and gallery
- `PUT /api/news/:id` - Update news with new images
- `DELETE /api/news/:id` - Delete news and all images

### Events

- `POST /api/events` - Create event with images
- `PUT /api/events/:id` - Update event with new images
- `DELETE /api/events/:id` - Delete event and all images

### Library

- `POST /api/library` - Upload book with cover image
- `PUT /api/library/:id` - Update book and files
- `DELETE /api/library/:id` - Delete book and all files

## File Deletion

When content is deleted, the system automatically:

1. Deletes the database record
2. Removes all associated files from Cloudinary using the stored `publicId`
3. Handles errors gracefully if Cloudinary deletion fails

```javascript
// Example deletion process
if (devotion.images && devotion.images.length > 0) {
  for (const image of devotion.images) {
    if (image.publicId) {
      try {
        await deleteFromCloudinary(image.publicId);
      } catch (deleteError) {
        console.error('Error deleting image from Cloudinary:', deleteError);
      }
    }
  }
}
```

## Error Handling

The system includes comprehensive error handling:

- **Upload failures**: Returns 500 error with details
- **File type validation**: Only allows image files for most endpoints
- **Size limits**: 10MB maximum file size
- **Cloudinary errors**: Logged but don't prevent database operations

## Frontend Integration

The frontend API service (`frontend/src/services/api.js`) provides methods for:

- Creating content with file uploads
- Updating content with new files
- Proper FormData handling for nested objects
- Error handling and response processing

## Security Considerations

- Files are validated by MIME type
- File size limits prevent abuse
- Cloudinary URLs are secure (HTTPS)
- Public IDs are stored for proper cleanup

## Monitoring and Maintenance

- Monitor Cloudinary usage and storage
- Regularly check for orphaned files
- Monitor upload success rates
- Track file size and optimization metrics

## Troubleshooting

### Common Issues

1. **Upload fails**: Check file size and type
2. **Images not displaying**: Verify Cloudinary URLs in database
3. **Deletion errors**: Check Cloudinary public IDs
4. **CORS issues**: Ensure proper CORS configuration

### Debug Steps

1. Check Cloudinary dashboard for uploaded files
2. Verify environment variables
3. Check multer configuration
4. Review error logs for specific issues

## Future Enhancements

- Image compression before upload
- Multiple image formats support
- Video file support for events
- Advanced image transformations
- CDN optimization
