# Render Deployment Guide for AY Rwanda Backend

## Prerequisites
- Render account (free tier available)
- GitHub repository with your code
- MongoDB Atlas account (or use Render's free MongoDB)

## Method 1: One-Click Deploy (Recommended)

### Step 1: Deploy from GitHub
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Select your repository: `Telesphore-Uwabera/RUM-AY-Website`
5. Configure the service:
   - **Name**: `ay-rwanda-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

### Step 2: Environment Variables
Set these in Render Dashboard → Your Service → Environment:

| Key | Value | Description |
|-----|-------|-------------|
| `NODE_ENV` | `production` | Environment |
| `PORT` | `10000` | Render's default port |
| `MONGODB_URI` | `mongodb+srv://...` | MongoDB Atlas connection |
| `JWT_SECRET` | `your-secret-key` | JWT signing secret |
| `JWT_EXPIRE` | `7d` | JWT expiration |
| `CLOUDINARY_CLOUD_NAME` | `your-cloud-name` | Cloudinary config |
| `CLOUDINARY_API_KEY` | `your-api-key` | Cloudinary config |
| `CLOUDINARY_API_SECRET` | `your-api-secret` | Cloudinary config |
| `EMAIL_HOST` | `smtp.gmail.com` | Email configuration |
| `EMAIL_PORT` | `587` | Email port |
| `EMAIL_USER` | `your-email@gmail.com` | Email username |
| `EMAIL_PASS` | `your-app-password` | Email password |
| `FRONTEND_URL` | `https://your-frontend.netlify.app` | Frontend URL |
| `ADMIN_PANEL_URL` | `https://your-admin.netlify.app` | Admin panel URL |

### Step 3: Deploy
Click "Create Web Service" and wait for deployment to complete.

## Method 2: Using render.yaml (Infrastructure as Code)

### Step 1: Update render.yaml
1. Update the `render.yaml` file with your specific values
2. Change the database and service names if needed
3. Update the frontend/admin panel URLs

### Step 2: Deploy via Render CLI
```bash
# Install Render CLI
npm install -g @render/cli

# Login to Render
render login

# Deploy using render.yaml
render deploy
```

## Method 3: Manual Configuration

### Step 1: Create Web Service
1. Go to Render Dashboard
2. Click "New +" → "Web Service"
3. Connect GitHub repository
4. Select repository and branch

### Step 2: Configure Build Settings
- **Root Directory**: `backend`
- **Build Command**: `npm install`
- **Start Command**: `npm start`
- **Node Version**: 18 (or latest)

### Step 3: Set Environment Variables
Add all required environment variables in the Environment tab.

## Database Options

### Option 1: MongoDB Atlas (Recommended)
1. Create a free MongoDB Atlas cluster
2. Get the connection string
3. Add `MONGODB_URI` environment variable

### Option 2: Render MongoDB (Free)
1. In Render Dashboard, create a new MongoDB service
2. Use the connection string provided by Render
3. Add `MONGODB_URI` environment variable

## Post-Deployment Configuration

### 1. Update Frontend URLs
Update your frontend and admin panel to use the new backend URL:
- Frontend: Update `VITE_API_BASE_URL` in Netlify
- Admin Panel: Update `VITE_API_BASE_URL` in Netlify

### 2. Test the Deployment
- Health check: `https://your-app.onrender.com/api/health`
- API endpoints: `https://your-app.onrender.com/api/...`

### 3. Configure Custom Domain (Optional)
1. Go to your service settings
2. Add custom domain
3. Configure DNS records

## Render-Specific Features

### Auto-Deploy
- Render automatically deploys when you push to your main branch
- You can disable auto-deploy in service settings

### Environment Management
- Use different environments for staging/production
- Environment variables are encrypted at rest

### Logs and Monitoring
- View real-time logs in Render Dashboard
- Set up alerts for errors
- Monitor performance metrics

### Scaling
- Free tier: 750 hours/month
- Paid tiers: Always-on services
- Auto-scaling available on paid plans

## Troubleshooting

### Common Issues

#### Build Failures
- Check Node.js version compatibility
- Verify all dependencies are in package.json
- Check build logs for specific errors

#### Environment Variables
- Ensure all required variables are set
- Check variable names for typos
- Verify sensitive values are correct

#### Database Connection
- Verify MongoDB URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has proper permissions

#### CORS Issues
- Update CORS configuration for new domain
- Check frontend/admin panel URLs

### Debugging
1. **Check Logs**: Render Dashboard → Your Service → Logs
2. **Test Locally**: Use same environment variables
3. **Health Check**: Visit `/api/health` endpoint

## Security Best Practices

1. **Environment Variables**: Never commit secrets to Git
2. **HTTPS**: Render provides free SSL certificates
3. **CORS**: Configure appropriate origins
4. **Rate Limiting**: Implement API rate limiting
5. **Input Validation**: Validate all inputs

## Cost Optimization

### Free Tier Limits
- 750 hours/month
- Services sleep after 15 minutes of inactivity
- 512MB RAM, 0.1 CPU

### Paid Plans
- Always-on services
- More resources
- Custom domains
- Better performance

## Monitoring and Maintenance

### Health Checks
- Set up health check endpoint
- Monitor service uptime
- Configure alerts

### Updates
- Keep dependencies updated
- Monitor security advisories
- Test updates in staging first

### Backups
- MongoDB Atlas provides automatic backups
- Consider additional backup strategies
- Test restore procedures

## Support

- Render Documentation: https://render.com/docs
- Render Support: Available through dashboard
- Community: Render Discord, Stack Overflow

## Quick Start Checklist

- [ ] Create Render account
- [ ] Connect GitHub repository
- [ ] Configure build settings
- [ ] Set environment variables
- [ ] Deploy service
- [ ] Test endpoints
- [ ] Update frontend URLs
- [ ] Configure custom domain (optional)
- [ ] Set up monitoring
- [ ] Test full application flow
