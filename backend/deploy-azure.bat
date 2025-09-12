@echo off
REM Azure Deployment Script for AY Rwanda Backend (Windows)

echo 🚀 Starting Azure Deployment for AY Rwanda Backend...

REM Check if Azure CLI is installed
az --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Azure CLI is not installed. Please install it first:
    echo    https://docs.microsoft.com/en-us/cli/azure/install-azure-cli
    pause
    exit /b 1
)

REM Check if logged in to Azure
az account show >nul 2>&1
if %errorlevel% neq 0 (
    echo 🔐 Please login to Azure first:
    az login
)

echo ✅ Azure CLI is ready

REM Set variables (update these as needed)
set RESOURCE_GROUP=ay-rwanda-rg
set APP_NAME=ay-rwanda-backend
set LOCATION=East US
set PLAN_NAME=ay-rwanda-plan

echo 📋 Deployment Configuration:
echo    Resource Group: %RESOURCE_GROUP%
echo    App Name: %APP_NAME%
echo    Location: %LOCATION%

REM Create resource group
echo 📦 Creating resource group...
az group create --name %RESOURCE_GROUP% --location "%LOCATION%"

REM Create app service plan
echo 🏗️ Creating app service plan...
az appservice plan create --name %PLAN_NAME% --resource-group %RESOURCE_GROUP% --sku FREE --is-linux

REM Create web app
echo 🌐 Creating web app...
az webapp create --resource-group %RESOURCE_GROUP% --plan %PLAN_NAME% --name %APP_NAME% --runtime "NODE|18-lts"

REM Configure app settings
echo ⚙️ Configuring app settings...
az webapp config appsettings set --resource-group %RESOURCE_GROUP% --name %APP_NAME% --settings NODE_ENV=production PORT=8080

echo ✅ Azure App Service created successfully!
echo.
echo 🔧 Next steps:
echo 1. Set your environment variables in Azure Portal:
echo    - Go to your App Service → Configuration → Application settings
echo    - Add MONGODB_URI, JWT_SECRET, CLOUDINARY_* variables
echo.
echo 2. Deploy your code:
echo    - Option A: Use Azure Portal → Deployment Center
echo    - Option B: Use Azure CLI: az webapp deployment source config
echo    - Option C: Use GitHub Actions (workflow already created)
echo.
echo 3. Test your deployment:
echo    - Visit: https://%APP_NAME%.azurewebsites.net
echo    - Check health endpoint: https://%APP_NAME%.azurewebsites.net/api/health
echo.
echo 🎉 Happy deploying!
pause
