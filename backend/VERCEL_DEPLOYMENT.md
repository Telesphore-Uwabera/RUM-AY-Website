# Vercel Deployment Guide for AY Rwanda Backend

## Prerequisites

1. **Vercel Account**: Sign up at https://vercel.com
2. **Vercel CLI**: Install globally with `npm i -g vercel`
3. **Environment Variables**: Prepare your production environment variables

## Deployment Steps

### 1. Install Vercel CLI (if not already installed)
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Navigate to Backend Directory
```bash
cd backend
```

### 4. Deploy to Vercel
```bash
vercel
```

### 5. Set Environment Variables
After deployment, set these environment variables in Vercel dashboard:

#### Required Variables:
- `MONGODB_URI` - Your MongoDB connection string
- `JWT_SECRET` - Random secret key for JWT tokens
- `JWT_EXPIRE` - Token expiration (e.g., "7d")

#### Optional Variables:
- `NODE_ENV` - "production"
- `CLOUDINARY_CLOUD_NAME` - Your Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Your Cloudinary API key
- `CLOUDINARY_API_SECRET` - Your Cloudinary API secret
- `EMAIL_HOST` - SMTP host (e.g., "smtp.gmail.com")
- `EMAIL_PORT` - SMTP port (e.g., "587")
- `EMAIL_USER` - Your email username
- `EMAIL_PASS` - Your email password
- `FRONTEND_URL` - Your frontend URL
- `ADMIN_PANEL_URL` - Your admin panel URL

### 6. Redeploy After Setting Variables
```bash
vercel --prod
```

## Configuration Files

- `vercel.json` - Vercel configuration
- `.vercelignore` - Files to ignore during deployment
- `package.json` - Dependencies and scripts

## API Endpoints

Once deployed, your API will be available at:
- `https://your-project-name.vercel.app/api/health` - Health check
- `https://your-project-name.vercel.app/api/events` - Events API
- `https://your-project-name.vercel.app/api/registrations` - Registrations API
- And all other endpoints...

## Troubleshooting

### Common Issues:
1. **Environment Variables**: Make sure all required variables are set
2. **MongoDB Connection**: Verify your MongoDB URI is correct
3. **CORS Issues**: Check if frontend URL is set correctly
4. **Build Errors**: Check Vercel logs for specific errors

### Useful Commands:
```bash
vercel logs -f          # View real-time logs
vercel env ls           # List environment variables
vercel env add          # Add environment variable
vercel --prod           # Deploy to production
vercel domains add      # Add custom domain
```

## Benefits of Vercel Deployment

1. **Fast Deployments**: Automatic deployments from GitHub
2. **Global CDN**: Fast API responses worldwide
3. **Easy Environment Management**: Simple variable configuration
4. **Automatic HTTPS**: SSL certificates included
5. **Serverless**: Pay only for what you use
6. **Real-time Logs**: Easy debugging and monitoring

## Next Steps

1. Deploy to Vercel using the steps above
2. Update your frontend to use the new Vercel API URL
3. Test all endpoints to ensure everything works
4. Set up custom domain if needed
5. Configure monitoring and alerts
