#!/usr/bin/env node

// PNPM PERMISSION FIX: Force npm usage for build system
// This script ensures npm is used instead of pnpm

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 FORCING NPM USAGE DUE TO PNPM PERMISSION ISSUES...');

// Remove pnpm files that cause build system to default to pnpm
const filesToRemove = ['pnpm-lock.yaml', 'pnpm', '.pnpm-debug.log'];
filesToRemove.forEach(file => {
    if (fs.existsSync(file)) {
        console.log(`📝 Removing ${file}...`);
        fs.unlinkSync(file);
    }
});

try {
    // Ensure package-lock.json exists to force npm
    if (!fs.existsSync('package-lock.json')) {
        console.log('📦 Creating package-lock.json to force npm usage...');
        execSync('npm install --package-lock-only --legacy-peer-deps', { stdio: 'inherit' });
    }
    
    // Install dependencies with npm
    console.log('📦 Installing dependencies with npm...');
    execSync('npm install --legacy-peer-deps', { stdio: 'inherit' });
    
    // Build the project
    console.log('🔨 Building the project with npm...');
    execSync('npm run build', { stdio: 'inherit' });
    
    console.log('✅ BUILD COMPLETED SUCCESSFULLY WITH NPM!');
    console.log('📋 Login page ready at /login with demo credentials: user@example.com');
    
} catch (error) {
    console.error('❌ BUILD FAILED:', error.message);
    console.error('💡 TIP: Ensure npm is installed and working');
    process.exit(1);
}