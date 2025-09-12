#!/bin/bash

# Azure Deployment Script for AY Rwanda Backend

echo "🚀 Starting Azure Deployment for AY Rwanda Backend..."

# Check if Azure CLI is installed
if ! command -v az &> /dev/null; then
    echo "❌ Azure CLI is not installed. Please install it first:"
    echo "   https://docs.microsoft.com/en-us/cli/azure/install-azure-cli"
    exit 1
fi

# Check if logged in to Azure
if ! az account show &> /dev/null; then
    echo "🔐 Please login to Azure first:"
    az login
fi

echo "✅ Azure CLI is ready"

# Set variables (update these as needed)
RESOURCE_GROUP="ay-rwanda-rg"
APP_NAME="ay-rwanda-backend"
LOCATION="East US"
PLAN_NAME="ay-rwanda-plan"

echo "📋 Deployment Configuration:"
echo "   Resource Group: $RESOURCE_GROUP"
echo "   App Name: $APP_NAME"
echo "   Location: $LOCATION"

# Create resource group
echo "📦 Creating resource group..."
az group create --name $RESOURCE_GROUP --location "$LOCATION"

# Create app service plan
echo "🏗️ Creating app service plan..."
az appservice plan create --name $PLAN_NAME --resource-group $RESOURCE_GROUP --sku FREE --is-linux

# Create web app
echo "🌐 Creating web app..."
az webapp create --resource-group $RESOURCE_GROUP --plan $PLAN_NAME --name $APP_NAME --runtime "NODE|18-lts"

# Configure app settings
echo "⚙️ Configuring app settings..."
az webapp config appsettings set --resource-group $RESOURCE_GROUP --name $APP_NAME --settings \
    NODE_ENV=production \
    PORT=8080

echo "✅ Azure App Service created successfully!"
echo ""
echo "🔧 Next steps:"
echo "1. Set your environment variables in Azure Portal:"
echo "   - Go to your App Service → Configuration → Application settings"
echo "   - Add MONGODB_URI, JWT_SECRET, CLOUDINARY_* variables"
echo ""
echo "2. Deploy your code:"
echo "   - Option A: Use Azure Portal → Deployment Center"
echo "   - Option B: Use Azure CLI: az webapp deployment source config"
echo "   - Option C: Use GitHub Actions (workflow already created)"
echo ""
echo "3. Test your deployment:"
echo "   - Visit: https://$APP_NAME.azurewebsites.net"
echo "   - Check health endpoint: https://$APP_NAME.azurewebsites.net/api/health"
echo ""
echo "🎉 Happy deploying!"
