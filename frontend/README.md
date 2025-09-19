# 🌐 AY Rwanda Frontend

A modern, responsive frontend application for the Adventist Youth Rwanda website, built with React 18, Vite, and Tailwind CSS.

## ✨ Features

- **Modern React 18** with hooks and functional components
- **Responsive design** with Tailwind CSS
- **Client-side routing** with React Router
- **Component-based architecture** for maintainability
- **API integration** with backend services
- **Mobile-first approach** for all devices
- **Real-time data** synchronization
- **Event registration** functionality
- **Library management** with online reading
- **Contact form** with validation

## 📱 Pages & Components

### 🏠 Pages
- **Home** (`/`) - Main landing page with hero, devotions, events, and announcements
- **About** (`/about`) - Mission, vision, and team information
- **Events** (`/events`) - Event listings and registration
- **Library** (`/library`) - Digital library with books and categories
- **Clubs** (`/clubs`) - Youth clubs and activities information
- **Contact** (`/contact`) - Contact information and forms

### 🧩 Key Components
- **Hero** - Dynamic image carousel with event highlights
- **YouthDevotions** - Daily spiritual content with auto-refresh
- **UpcomingEvents** - Event cards with registration functionality
- **LeaderMessage** - Message from AY Director
- **FeaturedBooks** - Library book showcase
- **VerseOfTheDay** - Daily Bible verse with auto-refresh
- **EventRegistrationForm** - Comprehensive event registration
- **LibraryManagement** - Book browsing and online reading
- **ContactForm** - Contact form with validation

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create environment file (optional):**
   ```bash
   # Create .env file
   VITE_API_URL=https://rum-ay-website.vercel.app/api
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open http://localhost:5173 in your browser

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
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Hero.jsx        # Hero section with carousel
│   │   ├── YouthDevotions.jsx # Daily devotions
│   │   ├── UpcomingEvents.jsx # Event listings
│   │   ├── LeaderMessage.jsx # Leader message section
│   │   ├── FeaturedBooks.jsx # Book showcase
│   │   ├── VerseOfTheDay.jsx # Daily Bible verse
│   │   ├── EventRegistrationForm.jsx # Event registration
│   │   ├── LibraryManagement.jsx # Library interface
│   │   ├── ContactForm.jsx # Contact form
│   │   └── ...             # Other components
│   ├── pages/              # Page-level components
│   │   ├── Home.jsx        # Home page
│   │   ├── About.jsx       # About page
│   │   ├── Events.jsx      # Events page
│   │   ├── Library.jsx     # Library page
│   │   ├── Clubs.jsx       # Clubs page
│   │   └── Contact.jsx     # Contact page
│   ├── services/           # API services
│   │   └── api.js          # API service class
│   ├── assets/             # Images and static files
│   │   ├── images/         # Image assets
│   │   └── ...             # Other assets
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Public assets
│   ├── books/              # Book files
│   ├── images/             # Public images
│   └── ...                 # Other public files
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🔌 API Integration

The frontend connects to the backend API for dynamic content:

### API Endpoints Used
- **Events**: `/api/events`, `/api/events/:id`
- **Registrations**: `/api/registrations`
- **Announcements**: `/api/announcements`
- **Devotions**: `/api/devotions/daily`
- **Verses**: `/api/verses/daily`
- **Books**: `/api/library`, `/api/library/:id/read`
- **Contact**: `/api/contact`

### API Service Configuration
```javascript
// Default API URL (can be overridden with environment variable)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rum-ay-website.vercel.app/api';
```

### Environment Configuration
Create a `.env` file in the frontend directory:
```env
VITE_API_URL=https://rum-ay-website.vercel.app/api
VITE_API_TIMEOUT=10000
```

## 🎨 Styling

### Tailwind CSS
- **Utility-first** CSS framework
- **Responsive design** with mobile-first approach
- **Custom color scheme** for AY branding
- **Component-based** styling approach
- **Dark mode** support (if needed)

### Custom CSS
- Global styles in `src/index.css`
- Component-specific styles when needed
- Responsive breakpoints for all screen sizes
- Custom animations and transitions

### Color Scheme
```css
/* Primary Colors */
--primary-blue: #1e40af
--primary-dark: #1e3a8a
--accent-gold: #f59e0b

/* Background Colors */
--bg-light: #f8fafc
--bg-dark: #1e293b
```

## 🧩 Component Development

### Creating New Components
1. Create component file in `src/components/`
2. Export as default function
3. Use Tailwind classes for styling
4. Follow naming conventions (PascalCase)
5. Add PropTypes or TypeScript for type safety

### Component Structure
```jsx
import React, { useState, useEffect } from 'react'

const ComponentName = ({ prop1, prop2 }) => {
  const [state, setState] = useState('')
  
  useEffect(() => {
    // Side effects
  }, [])
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Component content */}
    </div>
  )
}

export default ComponentName
```

### Component Best Practices
- Use functional components with hooks
- Implement proper error boundaries
- Add loading states for async operations
- Use proper accessibility attributes
- Follow responsive design principles

## 📊 State Management

Currently using React's built-in state management:
- **useState** for local component state
- **useEffect** for side effects and API calls
- **Props** for parent-child communication
- **Context API** for global state (if needed)

### Future Enhancements
- React Query for server state management
- Redux Toolkit for complex state
- Zustand for lightweight state management

## 🚀 Performance Optimization

### Implemented Optimizations
- **Code splitting** with React Router
- **Lazy loading** for components
- **Image optimization** with proper sizing
- **Bundle analysis** with build tools
- **Memoization** for expensive calculations

### Performance Monitoring
```bash
# Analyze bundle size
npm run build
npx vite-bundle-analyzer dist
```

### Best Practices
- Use React.memo for pure components
- Implement proper key props for lists
- Optimize images with proper formats
- Minimize bundle size with tree shaking
- Use dynamic imports for code splitting

## 🧪 Testing

### Manual Testing Checklist
- [ ] Test all routes and navigation
- [ ] Verify responsive design on different devices
- [ ] Check API integration and error handling
- [ ] Validate form submissions and validation
- [ ] Test event registration flow
- [ ] Verify library functionality
- [ ] Check contact form submission

### Future Testing Implementation
- Unit tests with Jest and React Testing Library
- Integration tests for API calls
- E2E tests with Cypress or Playwright
- Visual regression testing
- Performance testing

## 🚀 Build & Deployment

### Production Build
```bash
npm run build
```

### Build Optimization
- Automatic code splitting
- Tree shaking for unused code
- Minification and compression
- Asset optimization
- Source map generation

### Deployment Options

#### Vercel (Recommended)
1. Connect GitHub repository
2. Configure build settings:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
3. Deploy automatically on push

#### Netlify
1. Connect GitHub repository
2. Configure build settings
3. Set environment variables if needed
4. Deploy automatically

#### GitHub Pages
1. Enable GitHub Pages in repository settings
2. Use GitHub Actions for deployment
3. Configure custom domain if needed

### Environment Variables for Production
```env
VITE_API_URL=https://rum-ay-website.vercel.app/api
VITE_APP_NAME=AY Rwanda
VITE_APP_VERSION=1.0.0
```

## 🌐 Browser Support

### Supported Browsers
- **Modern browsers** (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Mobile browsers** (iOS Safari 14+, Chrome Mobile 90+)
- **Progressive Web App** features supported

### Polyfills
- Automatic polyfills for older browsers via Vite
- Custom polyfills for specific features if needed

## 📱 Progressive Web App (PWA)

### PWA Features (Future Implementation)
- Service worker for offline functionality
- Web app manifest for app-like experience
- Push notifications
- Background sync
- App installation prompts

## 🔧 Configuration Files

### Vite Configuration (`vite.config.js`)
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
```

### Tailwind Configuration (`tailwind.config.js`)
```javascript
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#1e40af',
          dark: '#1e3a8a'
        }
      }
    }
  },
  plugins: []
}
```

## 🐛 Troubleshooting

### Common Issues

1. **Port conflicts**:
   ```bash
   # Change port in vite.config.js
   server: { port: 3001 }
   ```

2. **API connection errors**:
   - Check backend server status
   - Verify API URL in environment variables
   - Check CORS settings

3. **Build failures**:
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

4. **Styling issues**:
   - Verify Tailwind configuration
   - Check CSS import order
   - Ensure proper class names

### Debug Mode
```bash
# Enable debug logging
DEBUG=true npm run dev
```

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes
4. Test thoroughly
5. Commit with conventional commits: `git commit -m "feat: add new feature"`
6. Push to your fork: `git push origin feature/new-feature`
7. Submit a pull request

### Code Style Guidelines
- Use functional components with hooks
- Follow React best practices
- Maintain consistent naming conventions
- Add proper comments and documentation
- Use Prettier for code formatting
- Follow ESLint rules

### Pull Request Guidelines
- Provide clear description of changes
- Include screenshots for UI changes
- Test on multiple browsers/devices
- Ensure all tests pass
- Update documentation if needed

## 📄 License

This project is developed for Adventist Youth Rwanda Union Mission.

## 📞 Support

For support or questions, please contact:
- **Developer**: Telesphore Uwabera
- **Email**: telesphore91073@gmail.com
- **GitHub**: [@Telesphore-Uwabera](https://github.com/Telesphore-Uwabera)