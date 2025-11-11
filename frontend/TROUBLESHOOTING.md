# Troubleshooting Guide

## Common Issues and Solutions

### ❌ pnpm Permission Error (EACCES)

**Problem**: `spawnSync pnpm EACCES` error when trying to run pnpm commands.

**Solutions**:

1. **Install pnpm globally**:
   ```bash
   npm install -g pnpm
   ```

2. **Use npm instead**:
   ```bash
   rm -f pnpm-lock.yaml
   npm install
   npm run build
   ```

3. **Fix pnpm permissions** (Linux/Mac):
   ```bash
   sudo chmod +x /usr/local/bin/pnpm
   # OR
   sudo chown $USER:$USER /usr/local/bin/pnpm
   ```

4. **Install pnpm via different method**:
   ```bash
   # Using curl
   curl -fsSL https://get.pnpm.io/install.sh | sh -
   
   # Using npm
   npm install -g pnpm@latest
   
   # Using brew (Mac)
   brew install pnpm
   ```

### 🔧 Build Issues

**Problem**: Build fails with module resolution errors.

**Solutions**:
1. Clear cache and reinstall:
   ```bash
   rm -rf node_modules package-lock.json pnpm-lock.yaml
   npm install
   ```

2. Check Node.js version (requires Node 18+):
   ```bash
   node --version
   ```

### 🚫 TypeScript Errors

**Problem**: TypeScript compilation errors.

**Solutions**:
1. Run type checking:
   ```bash
   npx tsc --noEmit
   ```

2. Clear TypeScript cache:
   ```bash
   rm -rf .tsbuildinfo
   ```

### 📦 Dependency Issues

**Problem**: Module not found or version conflicts.

**Solutions**:
1. Update all dependencies:
   ```bash
   npm update
   ```

2. Check for duplicate dependencies:
   ```bash
   npm ls
   ```

### 🎨 Styling Issues

**Problem**: Tailwind classes not working.

**Solutions**:
1. Ensure Tailwind is properly configured in `vite.config.ts`
2. Check `styles/index.css` imports
3. Rebuild the project:
   ```bash
   npm run build
   ```

### 🔄 Development Server Issues

**Problem**: Dev server won't start or hot reload not working.

**Solutions**:
1. Clear Vite cache:
   ```bash
   rm -rf node_modules/.vite
   ```

2. Restart with clean cache:
   ```bash
   npm run dev -- --force
   ```

### 🌐 Environment Variables

**Problem**: Environment variables not loading.

**Solutions**:
1. Create `.env` file in project root:
   ```bash
   VITE_USE_MOCK_DATA=true
   ```

2. Restart development server after changing env vars.

## Still Having Issues?

1. **Check the console**: Look for error messages in browser developer tools
2. **Verify Node version**: Ensure Node.js 18+ is installed
3. **Clear everything**: Delete `node_modules`, lock files, and reinstall
4. **Check file permissions**: Ensure all files are readable/writable
5. **Try different package manager**: Switch between npm/pnpm/yarn

## System Requirements

- **Node.js**: 18.0.0 or higher
- **npm**: 8.0.0 or higher (or pnpm 7.0.0+)
- **OS**: Windows 10+, macOS 10.15+, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Storage**: 1GB free space