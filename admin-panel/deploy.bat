@echo off
REM Admin Panel Deployment Script for Netlify (Windows)

echo 🚀 Starting Admin Panel Deployment...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo ✅ Node.js version:
node --version

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

REM Build for production
echo 🔨 Building for production...
call npm run build

if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)

echo ✅ Build completed successfully!
echo 📁 Build output is in the 'dist' directory
echo.
echo 🌐 Next steps for Netlify deployment:
echo 1. Drag the 'dist' folder to Netlify's deploy area, OR
echo 2. Connect your GitHub repository to Netlify, OR
echo 3. Use Netlify CLI: netlify deploy --prod --dir=dist
echo.
echo ⚠️  Don't forget to set the VITE_API_BASE_URL environment variable in Netlify!
pause
