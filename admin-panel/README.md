# 🎛️ AY Rwanda Admin Panel

A comprehensive admin panel for managing the Adventist Youth Rwanda website content, users, events, and operations. Built with React 18, Vite, and Tailwind CSS.

## ✨ Features

### 📊 Dashboard
- **Real-time analytics** and key metrics
- **User statistics** and activity overview
- **Event and content management** summary
- **Quick action buttons** for common tasks
- **Recent activities** feed
- **System health** indicators

### 👥 User Management
- **Complete CRUD operations** for user accounts
- **Role-based access control** (Admin, Leader, User)
- **Club assignment** with age validation:
  - **Adventurers**: 6-9 years
  - **Pathfinders**: 10-15 years
  - **Ambassadors**: 16-21 years
  - **Master Guides**: 16+ years
  - **PCM**: 18+ years
- **Profile management** and authentication
- **User activity tracking**
- **Bulk user operations**

### 📅 Event Management
- **Create, update, and delete** events
- **Multiple image uploads** to Cloudinary
- **Event registration tracking**
- **Status management** (Draft, Published, Ongoing, Completed)
- **Category and type** classification
- **Capacity management** and waitlists
- **Event analytics** and insights
- **Registration reports**

### 📝 Registration Management
- **View all event registrations**
- **Registration status updates**
- **Export registration data**
- **Registration analytics**
- **Waitlist management**
- **Communication with registrants**

### 🏛️ Clubs Management
- **Manage youth clubs** and activities
- **Club member assignments**
- **Club-specific events**
- **Age-based validation**
- **Club statistics** and reports

### 📚 Library Management
- **Book upload** with PDF/EPUB/DOC support
- **Cover image uploads**
- **Category management**
- **Search and filtering**
- **File storage** in Cloudinary
- **Reading statistics**
- **Book analytics**

### 📢 Content Management
- **Announcements**: Create and manage announcements
- **Devotions**: Daily devotionals with image support
- **Bible Verses**: Daily verse management
- **News**: News article management
- **Media management** with Cloudinary
- **Content scheduling**

### 📞 Contact Management
- **Handle contact form** submissions
- **Response tracking**
- **Contact analytics**
- **Email integration**

### 🔔 Notifications System
- **Real-time notification** management
- **User notification** preferences
- **System alerts** and updates
- **Email notifications**

### 📊 Analytics & Activities
- **Real-time activity** tracking
- **User engagement** metrics
- **Content performance** analytics
- **System activity** logs
- **Custom reports**

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Backend API running

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create environment file (optional):**
   ```bash
   # Create .env file
   VITE_API_URL=https://rum-ay-website.vercel.app/api
   VITE_APP_NAME=AY Rwanda Admin
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Access the admin panel:**
   Open http://localhost:5174 in your browser

## 🔐 Authentication

### Production Credentials
- **Email**: `telesphore91073@gmail.com`
- **Password**: `91073@Tecy`

### Role-Based Access
- **Admin**: Full access to all features
- **Leader**: Limited access to content management
- **User**: View-only access

## 🛠️ Development

### Running the Application
   ```bash
# Development mode with hot reload
npm run dev

# Build for production
   npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Project Structure
```
admin-panel/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Dashboard/       # Dashboard components
│   │   ├── Users/           # User management components
│   │   ├── Events/          # Event management components
│   │   ├── Library/         # Library management components
│   │   ├── Content/         # Content management components
│   │   ├── Analytics/       # Analytics components
│   │   └── Common/          # Shared components
│   ├── pages/              # Page-level components
│   │   ├── Dashboard.jsx   # Main dashboard
│   │   ├── Users.jsx       # User management page
│   │   ├── Events.jsx      # Event management page
│   │   ├── Registrations.jsx # Registration management
│   │   ├── Library.jsx     # Library management page
│   │   ├── Content.jsx     # Content management page
│   │   └── Analytics.jsx   # Analytics page
│   ├── services/           # API services
│   │   └── api.js          # API service class
│   ├── utils/              # Utility functions
│   │   ├── auth.js         # Authentication utilities
│   │   ├── validation.js   # Form validation
│   │   └── helpers.js      # Helper functions
│   ├── assets/             # Images and static files
│   │   ├── images/         # Image assets
│   │   └── icons/          # Icon assets
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Public assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🔌 API Integration

### API Endpoints Used
- **Authentication**: `/api/auth/login`, `/api/auth/logout`
- **Users**: `/api/users` (CRUD operations)
- **Events**: `/api/events` (CRUD operations)
- **Registrations**: `/api/registrations`
- **Books**: `/api/library` (CRUD operations)
- **Content**: `/api/announcements`, `/api/devotions`, `/api/verses`, `/api/news`
- **Contact**: `/api/contact`
- **Analytics**: `/api/activities`

### API Service Configuration
```javascript
// Default API URL (can be overridden with environment variable)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rum-ay-website.vercel.app/api';
```

## 🎨 UI Components

### Dashboard Components
- **StatsCard**: Display key metrics
- **ActivityFeed**: Recent activities
- **QuickActions**: Common action buttons
- **Charts**: Data visualization

### Management Components
- **DataTable**: Sortable, filterable tables
- **FormModal**: Reusable form modals
- **FileUpload**: Drag-and-drop file upload
- **ImageGallery**: Image management
- **StatusBadge**: Status indicators

### Common Components
- **Header**: Navigation and user menu
- **Sidebar**: Main navigation
- **Breadcrumb**: Navigation breadcrumbs
- **LoadingSpinner**: Loading states
- **ErrorMessage**: Error handling

## 📊 Data Management

### User Data
```javascript
{
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  age: Number,
  gender: String,
  church: String,
  club: String,
  role: String,
  isActive: Boolean,
  lastLogin: Date
}
```

### Event Data
```javascript
{
  title: String,
  description: String,
  startDate: Date,
  endDate: Date,
  location: Object,
  capacity: Number,
  registeredCount: Number,
  images: Array,
  status: String,
  isActive: Boolean
}
```

### Registration Data
```javascript
{
  event: ObjectId,
  user: ObjectId,
  registrationData: Object,
  status: String,
  registrationDate: Date
}
```

## 🎨 Styling

### Tailwind CSS Configuration
- **Custom color scheme** for admin branding
- **Responsive design** for all screen sizes
- **Dark mode** support (if needed)
- **Component-based** styling approach

### Custom Components
- **Admin-specific** styling classes
- **Data table** styling
- **Form styling** with validation states
- **Modal and overlay** styling

## 🔒 Security Features

### Authentication
- **JWT token** management
- **Automatic token** refresh
- **Role-based** access control
- **Session management**

### Data Protection
- **Input validation** on all forms
- **XSS protection** in data display
- **CSRF protection** for API calls
- **Secure file** upload handling

## 📱 Responsive Design

### Breakpoints
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+
- **Large Desktop**: 1440px+

### Mobile Features
- **Touch-friendly** interface
- **Swipe gestures** for navigation
- **Optimized forms** for mobile input
- **Responsive tables** with horizontal scroll

## 🚀 Performance Optimization

### Implemented Features
- **Code splitting** for faster loading
- **Lazy loading** for components
- **Image optimization** with proper sizing
- **Bundle optimization** with Vite
- **Caching strategies** for API calls

### Performance Monitoring
- **Bundle size** analysis
- **Loading time** optimization
- **Memory usage** monitoring
- **API response** time tracking

## 🧪 Testing

### Manual Testing Checklist
- [ ] Test all CRUD operations
- [ ] Verify responsive design
- [ ] Check form validations
- [ ] Test file uploads
- [ ] Verify authentication flow
- [ ] Check role-based access
- [ ] Test data export features

### Future Testing Implementation
- Unit tests with Jest and React Testing Library
- Integration tests for API calls
- E2E tests with Cypress
- Visual regression testing

## 🚀 Build & Deployment

### Production Build
```bash
npm run build
```

### Deployment Options

#### Vercel (Recommended)
1. Connect GitHub repository
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
3. Set environment variables
4. Deploy automatically

#### Netlify
1. Connect GitHub repository
2. Configure build settings
3. Set environment variables
4. Deploy automatically

### Environment Variables
```env
VITE_API_URL=https://rum-ay-website.vercel.app/api
VITE_APP_NAME=AY Rwanda Admin
VITE_APP_VERSION=1.0.0
```

## 🔧 Configuration

### Vite Configuration
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
```

### Tailwind Configuration
```javascript
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        admin: {
          primary: '#1e40af',
          secondary: '#64748b',
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444'
        }
      }
    }
  },
  plugins: []
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Authentication errors**:
   - Check JWT token validity
   - Verify API endpoint connectivity
   - Clear browser cache and localStorage

2. **File upload issues**:
   - Check Cloudinary configuration
   - Verify file size limits
   - Ensure proper file formats

3. **Data loading issues**:
   - Check API connectivity
   - Verify CORS settings
   - Check network tab for errors

4. **Build failures**:
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

### Debug Mode
```bash
# Enable debug logging
DEBUG=true npm run dev
```

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style Guidelines
- Use functional components with hooks
- Follow React best practices
- Maintain consistent naming conventions
- Add proper comments and documentation
- Use Prettier for code formatting

## 📄 License

This project is developed for Adventist Youth Rwanda Union Mission.

## 📞 Support

For support or questions, please contact:
- **Developer**: Telesphore Uwabera
- **Email**: telesphore91073@gmail.com
- **GitHub**: [@Telesphore-Uwabera](https://github.com/Telesphore-Uwabera)