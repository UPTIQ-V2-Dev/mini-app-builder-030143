#!/bin/bash
# Setup script to use npm instead of pnpm

echo "Setting up backend with npm..."

# Remove pnpm files if they exist
rm -f pnpm-lock.yaml pnpm-workspace.yaml

# Install dependencies with npm
npm install

# Generate Prisma client
npm run db:generate

# Run type checking
npm run typecheck

echo "Backend setup complete!"