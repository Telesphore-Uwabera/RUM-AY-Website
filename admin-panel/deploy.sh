#!/bin/bash

# Admin Panel Deployment Script for Netlify

echo "🚀 Starting Admin Panel Deployment..."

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

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Build for production
echo "🔨 Building for production..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build completed successfully!"
echo "📁 Build output is in the 'dist' directory"
echo ""
echo "🌐 Next steps for Netlify deployment:"
echo "1. Drag the 'dist' folder to Netlify's deploy area, OR"
echo "2. Connect your GitHub repository to Netlify, OR"
echo "3. Use Netlify CLI: netlify deploy --prod --dir=dist"
echo ""
echo "⚠️  Don't forget to set the VITE_API_BASE_URL environment variable in Netlify!"
