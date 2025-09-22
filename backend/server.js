import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { healthCheckEmail } from './config/mailer.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Import routes
import authRoutes from './routes/auth.js';
import eventsRoutes from './routes/events.js';
import announcementsRoutes from './routes/announcements.js';
import devotionsRoutes from './routes/devotions.js';
import versesRoutes from './routes/verses.js';
import newsRoutes from './routes/news.js';
import usersRoutes from './routes/users.js';
import clubsRoutes from './routes/clubs.js';
import libraryRoutes from './routes/library.js';
import contactRoutes from './routes/contact.js';
import activitiesRoutes from './routes/activities.js';
import notificationsRoutes from './routes/notifications.js';
import testRoutes from './routes/test.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Trust proxy to correctly detect HTTPS via x-forwarded-proto on Vercel
app.set('trust proxy', 1);

// Connect to MongoDB
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ay-rwanda');
    console.log(`📚 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Connect to database
connectDB();

// Import and run database migration
import { migrateDatabase } from './scripts/migrateDatabase.js';

// Run migration after database connection
mongoose.connection.once('open', async () => {
  console.log('🔄 Running database migration...');
  await migrateDatabase();
});

// Get current directory (correctly compute __dirname for ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Middleware
app.use(helmet());
app.use(cors({
  origin: [
    'http://localhost:3000',  // Frontend (local)
    'http://localhost:3001',  // Admin Panel (local alt)
    'http://localhost:5174',  // Admin Panel (Vite local)
    'http://localhost:5173',  // Alternative Vite port
    'https://ayrum.netlify.app',  // Frontend (production)
    'https://ayrwandadmin.netlify.app'  // Admin Panel (production)
  ],
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (if needed)
app.use('/uploads', express.static(join(__dirname, 'uploads')));

// Serve book files from backend public directory
app.use('/books', (req, res, next) => {
  // Allow embedding PDFs in iframes from our Netlify frontends
  res.removeHeader('X-Frame-Options');
  res.setHeader('Content-Security-Policy', "frame-ancestors 'self' https://ayrum.netlify.app https://ayrwandadmin.netlify.app");
  // Allow cross-origin resource loading for PDFs
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
}, express.static(join(__dirname, 'public', 'books')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/announcements', announcementsRoutes);
app.use('/api/devotions', devotionsRoutes);
app.use('/api/verses', versesRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/clubs', clubsRoutes);
app.use('/api/library', libraryRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/activities', activitiesRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/test', testRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  healthCheckEmail().then(emailStatus => {
    res.json({ 
      status: 'OK', 
      message: 'AY Rwanda Backend API is running',
      timestamp: new Date().toISOString(),
      version: '2.0.0',
      database: { connected: !!mongoose.connection?.readyState, host: mongoose.connection?.host || 'unknown' },
      email: emailStatus
    });
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to AY Rwanda Backend API',
    version: '2.0.0',
    description: 'Complete API for Adventist Youth Rwanda Website',
    endpoints: {
      // Core content
      events: '/api/events',
      announcements: '/api/announcements',
      devotions: '/api/devotions',
      verses: '/api/verses',
      
      // User management
      users: '/api/users',
      
      // Community features
      clubs: '/api/clubs',
      
      // Resources
      library: '/api/library',
      
      // Communication
      contact: '/api/contact',
      
      // System
      health: '/api/health'
    },
    features: [
      'Event Management',
      'User Authentication',
      'Club Management',
      'Library Resources',
      'Event Registration',
      'Contact Management',
      'Daily Devotions',
      'Bible Verses'
    ]
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Unhandled error:', err);
  console.error('Error stack:', err.stack);
  console.error('Request URL:', req.url);
  console.error('Request method:', req.method);
  console.error('Request headers:', req.headers);
  
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message || 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AY Rwanda Backend API v2.1 running on port ${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}`);
  console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`✨ New Features: Users, Clubs, Library, Registrations, Contact`);
});

export default app;
