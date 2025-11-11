#!/bin/bash

# Fix pnpm permission issue and build the project
# This script provides multiple solutions to resolve the EACCES error

echo "🔧 Task Manager App - Fixing pnpm permission issue..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

echo "📍 Current directory: $(pwd)"

# Solution 1: Try to fix pnpm permissions
echo "🔧 Attempting to fix pnpm permissions..."
if [ -f "/usr/local/bin/pnpm" ]; then
    echo "📋 pnpm found at /usr/local/bin/pnpm"
    # Try to make it executable (may require sudo)
    chmod +x /usr/local/bin/pnpm 2>/dev/null && echo "✅ Fixed pnpm permissions" || echo "⚠️  Could not fix permissions (may need sudo)"
else
    echo "⚠️  pnpm not found at /usr/local/bin/pnpm"
fi

# Solution 2: Test if pnpm works now
echo "🧪 Testing pnpm..."
if pnpm --version >/dev/null 2>&1; then
    echo "✅ pnmp is working! Using pnpm for build..."
    
    echo "📦 Installing dependencies with pnpm..."
    pnpm install
    
    echo "🔨 Building with pnpm..."
    pnpm build
    
    echo "✅ Build completed with pnpm!"
    exit 0
else
    echo "⚠️  pnpm still not working. Falling back to npm..."
fi

# Solution 3: Use npm as fallback
echo "📦 Using npm as fallback solution..."

# Remove pnpm lock file if it exists
if [ -f "pnpm-lock.yaml" ]; then
    echo "🗑️  Removing pnpm-lock.yaml..."
    rm -f pnmp-lock.yaml
fi

# Install dependencies with npm
echo "📦 Installing dependencies with npm..."
npm install --legacy-peer-deps

if [ $? -ne 0 ]; then
    echo "❌ npm install failed!"
    exit 1
fi

# Build the project
echo "🔨 Building the project with npm..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed!"
    exit 1
fi

echo "✅ Build completed successfully with npm!"

# Run additional checks
echo "🧪 Running code quality checks..."
npm run eslint
npm run prettier

echo "🎉 Task Manager App is ready!"
echo "📁 Build output is in the 'dist' folder"
echo "🚀 To preview: npm run preview"