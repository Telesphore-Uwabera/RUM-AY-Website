# Admin Panel Deployment Guide for Netlify

## Prerequisites
- Node.js 18+ installed
- Netlify account
- Backend API deployed and accessible

## Local Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   - Copy `.env.example` to `.env`
   - Update `VITE_API_BASE_URL` to point to your backend API

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Production Build

1. **Build for Production**
   ```bash
   npm run build
   ```

2. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Netlify Deployment

### Method 1: Drag & Drop
1. Run `npm run build` locally
2. Drag the `dist` folder to Netlify's deploy area

### Method 2: Git Integration
1. Connect your GitHub repository to Netlify
2. Set the following build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: `18`

### Method 3: Netlify CLI
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Login: `netlify login`
3. Deploy: `netlify deploy --prod --dir=dist`

## Environment Variables

Configure these in Netlify's site settings:

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `https://your-backend.herokuapp.com/api` |

## Important Notes

- The admin panel is a Single Page Application (SPA)
- All routes redirect to `index.html` (configured in `netlify.toml`)
- Static assets are cached for 1 year
- Security headers are configured for production

## Troubleshooting

### Build Issues
- Ensure Node.js version is 18+
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check for TypeScript/ESLint errors

### API Connection Issues
- Verify `VITE_API_BASE_URL` is correct
- Ensure backend CORS is configured for your domain
- Check browser console for network errors

### Routing Issues
- Ensure `netlify.toml` redirect rules are in place
- Test with `npm run preview` locally first

## Security Considerations

- Admin panel should be protected with authentication
- Use HTTPS in production
- Regularly update dependencies
- Monitor for security vulnerabilities

## Performance Optimization

- Images are optimized during build
- Code is minified and chunked
- Static assets are cached
- Consider implementing service worker for offline functionality
