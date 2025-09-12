b# 🎯 AY Rwanda Website

A comprehensive full-stack website for Adventist Youth Rwanda with a complete admin panel for content management, built with modern technologies and integrated with cloud services.

## 🏗️ Project Structure

```
RUM-AY-Website/
├── frontend/                 # Main website (React + Vite + Tailwind CSS)
├── admin-panel/             # Admin panel (React + Vite + Tailwind CSS)
├── backend/                 # Backend API (Node.js + Express + MongoDB)
└── README.md                # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account
- Cloudinary account
- Gmail SMTP credentials

### 1. Clone the Repository
```bash
git clone https://github.com/Telesphore-Uwabera/RUM-AY-Website.git
cd RUM-AY-Website
```

### 2. Install Dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install admin panel dependencies
cd ../admin-panel
npm install
```

### 3. Environment Setup
Create a `.env` file in the `backend` directory:
```env
# Server Configuration
PORT=5001
NODE_ENV=development

# Database Configuration - MongoDB Atlas
MONGODB_URI=mongodb+srv://AYRwanda:91073Tecy@cluster0.sybcb.mongodb.net/AYRwanda?retryWrites=true&w=majority&appName=Cluster0

# JWT Secret
JWT_SECRET=ay-rwanda-super-secret-jwt-key-2024-youth-ministry

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=email@gmail.com
SMTP_PASS=app-password

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=cloud-name
CLOUDINARY_API_KEY=api-key
CLOUDINARY_API_SECRET=api-secret
```

### 4. Start the Application

**Start Backend Server:**
```bash
cd backend
npm run dev
```
Backend runs on: http://localhost:5000

**Start Main Website:**
```bash
cd frontend
npm run dev
```
Website runs on: http://localhost:5173

**Start Admin Panel:**
```bash
cd admin-panel
npm run dev
```
Admin panel runs on: http://localhost:5174

## 📱 Main Website Features

### 🏠 **Home Page**
- Dynamic hero section with rotating content
- Real-time youth devotions (limited to 3, auto-refresh)
- Upcoming events with "No upcoming events" fallback
- Latest news (3 most recent items)
- Daily Bible verse with auto-refresh
- Featured announcements (limited to 4)

### 📖 **About Us**
- Mission and vision statements
- Core values and principles
- Leadership team profiles
- History and purpose
- Contact information

### 📅 **Events & Announcements**
- Dynamic event listings with image galleries
- Event registration functionality
- Full announcement content with "Read More" modals
- Real-time updates from admin panel

### 📚 **Library**
- Digital book collection with categories
- "Read Online" functionality (replaces downloads)
- Book search and filtering
- Cover image previews

### 📞 **Contact**
- Contact form with SMTP email integration
- Real-time form validation
- Success/error feedback

## 🎛️ Admin Panel Features

### 📊 **Dashboard**
- Real-time analytics and metrics
- User statistics and activity overview
- Event and content management summary
- Quick action buttons

### 👥 **User Management**
- Complete user CRUD operations
- Role-based access control (Admin, Leader, Youth)
- Club assignment with age validation:
  - **Adventurers**: 6-9 years
  - **Pathfinders**: 10-15 years
  - **Ambassadors**: 16-21 years
  - **Master Guides**: 16+ years
  - **PCM**: 18+ years
- Profile management and authentication

### 📅 **Event Management**
- Create, update, and delete events
- Multiple image uploads to Cloudinary
- Event registration tracking
- Status management (Upcoming, Ongoing, Completed)
- Category and type classification

### 📚 **Library Management**
- Book upload with PDF/EPUB/DOC support
- Cover image uploads
- Category management
- Search and filtering
- File storage in Cloudinary

### 📢 **Content Management**
- **Announcements**: Create and manage announcements
- **Devotions**: Daily devotionals with image support
- **Bible Verses**: Daily verse management
- **News**: News article management

### 📊 **Analytics & Activities**
- Real-time activity tracking
- User engagement metrics
- Content performance analytics
- System activity logs

### 🔔 **Notifications System**
- Real-time notification management
- User notification preferences
- System alerts and updates

## 🔐 Admin Panel Access

**Production Credentials**:
- Email: `telesphore91073@gmail.com`
- Password: `91073@Tecy`

## 🛠️ Development Commands

### Main Website
```bash
cd frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Admin Panel
```bash
cd admin-panel
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Backend API
```bash
cd backend
npm run dev          # Start development server
npm start            # Start production server
```

## 🌐 Ports

- **Main Website**: http://localhost:5173
- **Admin Panel**: http://localhost:5174
- **Backend API**: http://localhost:5000

## 🔧 Technologies

### Frontend (Both Website & Admin)
- **React.js 18**: Modern UI framework
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Heroicons**: Beautiful icon library
- **React Router**: Client-side routing
- **Axios**: HTTP client for API calls

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB Atlas**: Cloud database service
- **Mongoose**: MongoDB object modeling
- **JWT**: JSON Web Token authentication
- **Bcrypt**: Password hashing
- **Multer**: File upload handling
- **Cloudinary**: Cloud media management
- **Nodemailer**: Email service integration

### Database Models
- **Users**: Authentication and user management
- **Events**: Event management with images
- **Books**: Library management with file uploads
- **Announcements**: Content management
- **Devotions**: Daily devotionals
- **Verses**: Bible verse management
- **News**: News article management
- **Registrations**: Event registration tracking
- **Contacts**: Contact form submissions
- **Notifications**: System notifications
- **Activities**: Activity logging

## 🚀 Key Features

### ✅ **Fully Functional**
- Complete CRUD operations for all content
- Real-time data synchronization
- File uploads to Cloudinary
- Email integration with SMTP
- User authentication and authorization
- Age-based club validation
- Responsive design for all devices

### ✅ **Admin Panel**
- Intuitive dashboard with real-time metrics
- Complete content management system
- User management with role-based access
- File upload and media management
- Analytics and activity tracking
- Notification system

### ✅ **Frontend Website**
- Dynamic content from database
- Real-time updates
- Mobile-responsive design
- SEO-optimized pages
- Fast loading with Vite
- Modern UI/UX design

## 🚀 Deployment

### Backend Deployment
1. Deploy to cloud service (Heroku, Railway, etc.)
2. Set environment variables
3. Ensure MongoDB Atlas connection
4. Configure Cloudinary credentials

### Frontend Deployment
1. Build production files:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy `dist` folder to hosting service

### Admin Panel Deployment
1. Build production files:
   ```bash
   cd admin-panel
   npm run build
   ```
2. Deploy `dist` folder to hosting service

## 📞 Support

For questions, support, or contributions, contact:
- **Developer**: Telesphore Uwabera
- **Email**: telesphore91073@gmail.com
- **GitHub**: [@Telesphore-Uwabera](https://github.com/Telesphore-Uwabera)

## 📄 License

This project is developed for Adventist Youth Rwanda Union Mission. 