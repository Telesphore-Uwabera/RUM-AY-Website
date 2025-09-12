#!/bin/bash

# Render Deployment Script for AY Rwanda Backend

echo "🚀 Starting Render Deployment for AY Rwanda Backend..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if Render CLI is installed
if ! command -v render &> /dev/null; then
    echo "📦 Installing Render CLI..."
    npm install -g @render/cli
fi

# Check if logged in to Render
if ! render whoami &> /dev/null; then
    echo "🔐 Please login to Render first:"
    render login
fi

echo "✅ Render CLI is ready"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Test the application locally
echo "🧪 Testing application locally..."
npm start &
APP_PID=$!
sleep 5

# Check if the app is running
if curl -f http://localhost:5000/api/health &> /dev/null; then
    echo "✅ Application is running locally"
    kill $APP_PID
else
    echo "❌ Application failed to start locally"
    kill $APP_PID
    exit 1
fi

echo "✅ Local test passed"

# Deploy to Render
echo "🚀 Deploying to Render..."
if [ -f "render.yaml" ]; then
    echo "📋 Using render.yaml configuration..."
    render deploy
else
    echo "⚠️  No render.yaml found. Please deploy manually through Render Dashboard."
    echo ""
    echo "🌐 Next steps:"
    echo "1. Go to https://dashboard.render.com"
    echo "2. Click 'New +' → 'Web Service'"
    echo "3. Connect your GitHub repository"
    echo "4. Set Root Directory to 'backend'"
    echo "5. Set Build Command to 'npm install'"
    echo "6. Set Start Command to 'npm start'"
    echo "7. Configure environment variables"
    echo "8. Deploy!"
fi

echo "🎉 Deployment process completed!"
echo ""
echo "📋 Don't forget to:"
echo "1. Set all required environment variables in Render Dashboard"
echo "2. Update frontend and admin panel URLs to use the new backend URL"
echo "3. Test all API endpoints"
echo "4. Configure custom domain if needed"
