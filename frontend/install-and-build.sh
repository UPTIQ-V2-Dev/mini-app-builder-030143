#!/bin/bash

# Alternative script to install and build using npm when pnpm has permission issues

echo "🔧 Fixing pnpm permission issue by using npm..."

# Remove pnpm lock file if exists
if [ -f "pnpm-lock.yaml" ]; then
    echo "📝 Removing pnpm-lock.yaml..."
    rm -f pnmp-lock.yaml
fi

# Install dependencies with npm
echo "📦 Installing dependencies with npm..."
npm install --legacy-peer-deps

# Build the project
echo "🔨 Building the project..."
npm run build

echo "✅ Build completed successfully!"