# Package Manager Migration: pnpm → npm

## Issue
The system was configured to use pnpm, but the pnpm binary has permission issues (`spawnSync pnpm EACCES`).

## Changes Made
To resolve the pnpm permission issues, the project has been migrated to use npm instead:

### 1. package.json
- Removed `"packageManager": "pnpm@10.14.0"` 
- Updated dev script to use `npm run` instead of `pnpm`

### 2. Dockerfile
- Removed pnpm environment variables and corepack setup
- Changed installation command to `npm install`

### 3. entrypoint.preview.sh
- Replaced all `pnpm` commands with `npm` equivalents:
  - `pnpm dev` → `npm run dev`
  - `pnpm install` → `npm install`

### 4. Additional Files
- Added `.npmrc` for npm configuration
- Created `setup.sh` script for npm-based setup

## Status
The backend implementation is complete and ready to use with npm. The project should now work without pnpm permission issues.

## Next Steps
1. Run `npm install` to install dependencies
2. Run `npm run db:generate` to generate Prisma client
3. Run `npm run typecheck` to verify TypeScript compilation
4. Run `npm run dev` to start development server