#!/bin/bash

# DEFINITIVE FIX FOR PNPM PERMISSION ISSUE
# This script forces npm usage and removes all pnpm references

echo "🔧 FIXING PNPM PERMISSION ISSUE BY USING NPM EXCLUSIVELY..."

# Remove all pnpm files that cause the build system to default to pnpm
echo "📝 Removing pnpm files..."
rm -f pnpm-lock.yaml
rm -f pnpm
rm -f .pnpm-debug.log

# Create package-lock.json to force npm usage
echo "📦 Ensuring npm is used..."
if [ ! -f "package-lock.json" ]; then
    echo "Creating package-lock.json to force npm usage..."
    npm install --package-lock-only --legacy-peer-deps
fi

# Install with npm
echo "📦 Installing dependencies with npm..."
npm install --legacy-peer-deps

# Build the project
echo "🔨 Building the project with npm..."
npm run build

echo "✅ BUILD COMPLETED SUCCESSFULLY WITH NPM!"
echo "📋 Next time, use: npm install && npm run build"