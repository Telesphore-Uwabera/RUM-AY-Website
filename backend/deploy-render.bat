@echo off
REM Render Deployment Script for AY Rwanda Backend (Windows)

echo 🚀 Starting Render Deployment for AY Rwanda Backend...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js version:
node --version

REM Check if Render CLI is installed
render --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📦 Installing Render CLI...
    npm install -g @render/cli
)

REM Check if logged in to Render
render whoami >nul 2>&1
if %errorlevel% neq 0 (
    echo 🔐 Please login to Render first:
    render login
)

echo ✅ Render CLI is ready

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully

echo 🎉 Ready for Render deployment!
echo.
echo 🌐 Next steps:
echo 1. Go to https://dashboard.render.com
echo 2. Click "New +" → "Web Service"
echo 3. Connect your GitHub repository
echo 4. Set Root Directory to "backend"
echo 5. Set Build Command to "npm install"
echo 6. Set Start Command to "npm start"
echo 7. Configure environment variables
echo 8. Deploy!
echo.
echo 📋 Don't forget to:
echo 1. Set all required environment variables in Render Dashboard
echo 2. Update frontend and admin panel URLs to use the new backend URL
echo 3. Test all API endpoints
echo 4. Configure custom domain if needed
pause
