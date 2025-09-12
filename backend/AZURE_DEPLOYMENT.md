# Azure App Service Deployment Guide

## Prerequisites
- Azure account with active subscription
- Azure CLI installed
- Node.js 18+ installed locally
- MongoDB Atlas cluster set up

## Method 1: Azure Portal (Recommended)

### Step 1: Create App Service
1. Go to [Azure Portal](https://portal.azure.com)
2. Click "Create a resource" → "Web App"
3. Fill in the details:
   - **Resource Group**: Create new or use existing
   - **Name**: `ay-rwanda-backend` (must be globally unique)
   - **Runtime stack**: Node 18 LTS
   - **Operating System**: Linux
   - **Region**: Choose closest to your users
   - **Pricing Plan**: Free F1 (for testing) or Basic B1 (for production)

### Step 2: Configure Environment Variables
In your App Service → Configuration → Application settings, add:

| Key | Value | Description |
|-----|-------|-------------|
| `NODE_ENV` | `production` | Environment |
| `PORT` | `8080` | Server port |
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

### Step 3: Deploy Code
1. Go to Deployment Center in your App Service
2. Choose "GitHub" as source
3. Connect your repository
4. Set:
   - **Branch**: `main`
   - **Build provider**: `App Service build service`
   - **Build command**: `npm install`
   - **Startup command**: `npm start`

## Method 2: Azure CLI

### Step 1: Login and Create Resource Group
```bash
az login
az group create --name ay-rwanda-rg --location "East US"
```

### Step 2: Create App Service Plan
```bash
az appservice plan create --name ay-rwanda-plan --resource-group ay-rwanda-rg --sku FREE --is-linux
```

### Step 3: Create Web App
```bash
az webapp create --resource-group ay-rwanda-rg --plan ay-rwanda-plan --name ay-rwanda-backend --runtime "NODE|18-lts"
```

### Step 4: Configure Environment Variables
```bash
az webapp config appsettings set --resource-group ay-rwanda-rg --name ay-rwanda-backend --settings NODE_ENV=production PORT=8080 MONGODB_URI="your-mongodb-uri"
```

### Step 5: Deploy from GitHub
```bash
az webapp deployment source config --resource-group ay-rwanda-rg --name ay-rwanda-backend --repo-url https://github.com/Telesphore-Uwabera/RUM-AY-Website --branch main --manual-integration
```

## Method 3: GitHub Actions (CI/CD)

### Step 1: Create Azure Service Principal
```bash
az ad sp create-for-rbac --name "ay-rwanda-deploy" --role contributor --scopes /subscriptions/{subscription-id}/resourceGroups/{resource-group} --sdk-auth
```

### Step 2: Add GitHub Secrets
In your GitHub repository → Settings → Secrets, add:
- `AZURE_CREDENTIALS`: Output from step 1
- `AZURE_WEBAPP_NAME`: Your app service name
- `AZURE_RESOURCE_GROUP`: Your resource group name

### Step 3: Create GitHub Actions Workflow
Create `.github/workflows/azure-deploy.yml` (see below)

## Post-Deployment Configuration

### 1. Enable CORS
Ensure your backend allows requests from:
- Frontend domain (Netlify)
- Admin panel domain (Netlify)

### 2. Configure Custom Domain (Optional)
1. Go to Custom domains in App Service
2. Add your domain
3. Configure DNS records

### 3. Set up SSL Certificate
- Azure provides free SSL certificates
- Enable "HTTPS Only" in TLS/SSL settings

### 4. Configure Logging
1. Go to App Service logs
2. Enable Application Logging
3. Set log level to "Information"

## Monitoring and Maintenance

### Application Insights
1. Enable Application Insights
2. Monitor performance and errors
3. Set up alerts

### Backup Strategy
1. Enable automatic backups
2. Configure retention period
3. Test restore procedures

## Troubleshooting

### Common Issues
1. **Build Failures**: Check Node.js version and dependencies
2. **Environment Variables**: Verify all required variables are set
3. **Database Connection**: Check MongoDB Atlas IP whitelist
4. **CORS Errors**: Verify frontend URLs in CORS configuration

### Logs
- View logs in App Service → Log stream
- Download logs from App Service → Advanced Tools → Kudu

## Security Best Practices

1. **Environment Variables**: Never commit secrets to Git
2. **HTTPS Only**: Enable HTTPS redirect
3. **Rate Limiting**: Configure appropriate limits
4. **Input Validation**: Validate all inputs
5. **Dependencies**: Keep dependencies updated

## Cost Optimization

1. **App Service Plan**: Choose appropriate tier
2. **Scaling**: Configure auto-scaling rules
3. **Monitoring**: Monitor usage and costs
4. **Reserved Instances**: Consider for production workloads

## Support

- Azure Documentation: https://docs.microsoft.com/azure/
- Azure Support: Available through Azure Portal
- Community: Stack Overflow, Azure Forums
