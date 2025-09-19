# 🚀 AY Rwanda Backend API

A comprehensive RESTful API for the Adventist Youth Rwanda website, providing endpoints for managing events, announcements, devotions, users, registrations, and more.

## ✨ Features

- **RESTful API** with Express.js
- **MongoDB Atlas** integration with Mongoose
- **JWT Authentication** and authorization
- **File Upload** support with Cloudinary
- **Email Integration** with Nodemailer
- **CORS enabled** for frontend communication
- **Security middleware** (Helmet, Rate limiting)
- **Request logging** (Morgan)
- **Environment configuration** support
- **Vercel deployment** ready

## 🛠️ API Endpoints

### 🔐 Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/reset-password` - Reset password
- `GET /api/auth/me` - Get current user profile

### 📅 Events
- `GET /api/events` - Get all events (with pagination)
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create new event (Admin only)
- `PUT /api/events/:id` - Update event (Admin only)
- `DELETE /api/events/:id` - Delete event (Admin only)
- `GET /api/events/featured` - Get featured events
- `GET /api/events/upcoming` - Get upcoming events

### 📝 Registrations
- `GET /api/registrations` - Get all registrations (Admin only)
- `POST /api/registrations` - Create event registration
- `GET /api/registrations/:id` - Get registration by ID
- `PUT /api/registrations/:id` - Update registration (Admin only)
- `DELETE /api/registrations/:id` - Delete registration (Admin only)
- `GET /api/registrations/event/:eventId` - Get registrations for event

### 📢 Announcements
- `GET /api/announcements` - Get all announcements
- `GET /api/announcements/:id` - Get announcement by ID
- `POST /api/announcements` - Create new announcement (Admin only)
- `PUT /api/announcements/:id` - Update announcement (Admin only)
- `DELETE /api/announcements/:id` - Delete announcement (Admin only)
- `GET /api/announcements/featured` - Get featured announcements

### 🙏 Devotions
- `GET /api/devotions` - Get all devotions
- `GET /api/devotions/daily` - Get daily devotion
- `GET /api/devotions/:id` - Get devotion by ID
- `POST /api/devotions` - Create new devotion (Admin only)
- `PUT /api/devotions/:id` - Update devotion (Admin only)
- `DELETE /api/devotions/:id` - Delete devotion (Admin only)

### 📖 Bible Verses
- `GET /api/verses` - Get all verses
- `GET /api/verses/daily` - Get verse of the day
- `GET /api/verses/:id` - Get verse by ID
- `POST /api/verses` - Create new verse (Admin only)
- `PUT /api/verses/:id` - Update verse (Admin only)
- `DELETE /api/verses/:id` - Delete verse (Admin only)

### 👥 Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID (Admin only)
- `PUT /api/users/:id` - Update user (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)
- `GET /api/users/clubs` - Get users by club

### 🏛️ Clubs
- `GET /api/clubs` - Get all clubs
- `GET /api/clubs/:id` - Get club by ID
- `POST /api/clubs` - Create new club (Admin only)
- `PUT /api/clubs/:id` - Update club (Admin only)
- `DELETE /api/clubs/:id` - Delete club (Admin only)

### 📚 Library
- `GET /api/library` - Get all books
- `GET /api/library/:id` - Get book by ID
- `POST /api/library` - Upload new book (Admin only)
- `PUT /api/library/:id` - Update book (Admin only)
- `DELETE /api/library/:id` - Delete book (Admin only)
- `GET /api/library/:id/read` - Get book download/read URL
- `GET /api/library/:id/stream` - Stream book content

### 📰 News
- `GET /api/news` - Get all news articles
- `GET /api/news/:id` - Get news article by ID
- `POST /api/news` - Create news article (Admin only)
- `PUT /api/news/:id` - Update news article (Admin only)
- `DELETE /api/news/:id` - Delete news article (Admin only)

### 📞 Contact
- `GET /api/contact` - Get all contact submissions (Admin only)
- `POST /api/contact` - Submit contact form
- `PUT /api/contact/:id` - Update contact submission (Admin only)
- `DELETE /api/contact/:id` - Delete contact submission (Admin only)

### 🔔 Notifications
- `GET /api/notifications` - Get user notifications
- `POST /api/notifications` - Create notification (Admin only)
- `PUT /api/notifications/:id` - Mark notification as read
- `DELETE /api/notifications/:id` - Delete notification

### 📊 Activities
- `GET /api/activities` - Get all activities (Admin only)
- `POST /api/activities` - Log activity

### 🧪 Testing
- `GET /api/test/email/health` - Test email service health
- `POST /api/test/email` - Send test email
- `GET /api/health` - API health status

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account
- Cloudinary account
- Gmail SMTP credentials

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create environment file:**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d

   # Email Configuration
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ADMIN_EMAIL=admin@example.com
   EMAIL_FROM_NAME=AY Rwanda
   EMAIL_FROM_ADDRESS=noreply@ayrwanda.org
   EMAIL_SERVICE=gmail

   # Cloudinary Configuration
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret

   # Frontend URL
   FRONTEND_URL=http://localhost:5173
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **API will be available at:**
   http://localhost:5000

## 🛠️ Development

### Running the Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start

# Run tests (when available)
npm test
```

### Project Structure
```
backend/
├── config/              # Configuration files
│   ├── cloudinary.js    # Cloudinary configuration
│   └── mailer.js        # Email configuration
├── controllers/         # Business logic controllers
├── middleware/          # Custom middleware
│   ├── auth.js          # Authentication middleware
│   └── parseFormData.js # Form data parsing
├── models/              # Database models
│   ├── User.js          # User model
│   ├── Event.js         # Event model
│   ├── Registration.js  # Registration model
│   ├── Book.js          # Book model
│   └── ...              # Other models
├── routes/              # API route handlers
├── services/            # Business services
├── templates/           # Email templates
├── scripts/             # Utility scripts
├── server.js            # Main server file
├── package.json         # Dependencies
├── vercel.json          # Vercel configuration
└── README.md            # This file
```

## 📊 Data Models

### User Model
```javascript
{
  firstName: String,
  lastName: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  age: Number,
  gender: String,
  church: String,
  club: String,
  role: String (enum: ['user', 'leader', 'admin']),
  isActive: Boolean,
  lastLogin: Date
}
```

### Event Model
```javascript
{
  title: String,
  description: String,
  shortDescription: String,
  eventType: String,
  startDate: Date,
  endDate: Date,
  startTime: String,
  endTime: String,
  location: Object,
  organizer: Object,
  capacity: Number,
  registeredCount: Number,
  registrationFee: Object,
  requirements: [String],
  images: [Object],
  documents: [Object],
  tags: [String],
  targetAudience: String,
  isOnline: Boolean,
  onlineLink: String,
  isActive: Boolean,
  isFeatured: Boolean,
  status: String,
  views: Number,
  requiresRegistration: Boolean
}
```

### Registration Model
```javascript
{
  event: ObjectId (ref: 'Event'),
  user: ObjectId (ref: 'User') (optional),
  registrationData: {
    fullName: String,
    email: String,
    phone: String,
    age: Number,
    gender: String,
    club: String,
    emergencyContact: Object,
    medicalInfo: Object,
    specialRequests: String
  },
  status: String (enum: ['Pending', 'Confirmed', 'Cancelled']),
  isActive: Boolean,
  registrationDate: Date
}
```

## 🔧 Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `PORT` | Server port | No | `5000` |
| `NODE_ENV` | Environment mode | No | `development` |
| `MONGODB_URI` | MongoDB connection string | Yes | - |
| `JWT_SECRET` | JWT secret key | Yes | - |
| `JWT_EXPIRE` | JWT expiration time | No | `7d` |
| `SMTP_HOST` | SMTP server host | Yes | - |
| `SMTP_PORT` | SMTP server port | No | `587` |
| `SMTP_USER` | SMTP username | Yes | - |
| `SMTP_PASS` | SMTP password | Yes | - |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | Yes | - |
| `CLOUDINARY_API_KEY` | Cloudinary API key | Yes | - |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret | Yes | - |
| `FRONTEND_URL` | Frontend URL for CORS | No | `http://localhost:5173` |

## 🧪 Testing the API

### Using curl
```bash
# Health check
curl https://rum-ay-website.vercel.app/api/health

# Get all events
curl https://rum-ay-website.vercel.app/api/events

# Get daily devotion
curl https://rum-ay-website.vercel.app/api/devotions/daily

# Get daily verse
curl https://rum-ay-website.vercel.app/api/verses/daily

# Test email health
curl https://rum-ay-website.vercel.app/api/test/email/health
```

### Using Postman
1. Import the API collection
2. Set base URL: `https://rum-ay-website.vercel.app`
3. Use authentication endpoints to get JWT token
4. Include token in Authorization header for protected routes

## 🚀 Deployment (Vercel)

### 1. Connect to GitHub
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Select the `backend` folder as the root directory

### 2. Configure Environment Variables
In Vercel dashboard, add all required environment variables:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_key
JWT_EXPIRE=7d
NODE_ENV=production
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=https://your-frontend-domain.com
```

### 3. Deploy
- Vercel will automatically deploy on every push to main branch
- Production URL: `https://rum-ay-website.vercel.app`

### 4. Custom Domain (Optional)
- Add your custom domain in Vercel dashboard
- Configure DNS settings as instructed

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for secure password storage
- **CORS Protection**: Configured for specific origins
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Mongoose schema validation
- **Helmet**: Security headers
- **Environment Variables**: Sensitive data protection

## 📈 Performance Features

- **MongoDB Indexes**: Optimized database queries
- **Pagination**: Efficient data loading
- **Image Optimization**: Cloudinary integration
- **Caching**: Strategic caching implementation
- **Compression**: Gzip compression enabled

## 🛠️ Utility Scripts

Located in `scripts/` directory:
- `createAdmin.js` - Create admin user
- `testEmail.js` - Test email functionality
- `migrateDatabase.js` - Database migration
- `initializeCollections.js` - Initialize database collections

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**:
   - Check MongoDB Atlas connection string
   - Verify network access in MongoDB Atlas
   - Ensure database user has proper permissions

2. **Email Not Working**:
   - Verify SMTP credentials
   - Check Gmail app password setup
   - Test with `/api/test/email/health` endpoint

3. **File Upload Issues**:
   - Verify Cloudinary credentials
   - Check file size limits
   - Ensure proper file format support

4. **Authentication Issues**:
   - Verify JWT secret is set
   - Check token expiration settings
   - Ensure proper middleware order

### Debug Mode
```bash
NODE_ENV=development npm run dev
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- Use ES6+ features
- Follow async/await pattern
- Add proper error handling
- Include JSDoc comments
- Maintain consistent naming

## 📄 License

This project is developed for Adventist Youth Rwanda Union Mission.

## 📞 Support

For support or questions, please contact:
- **Developer**: Telesphore Uwabera
- **Email**: telesphore91073@gmail.com
- **GitHub**: [@Telesphore-Uwabera](https://github.com/Telesphore-Uwabera)