# Project Context & Memory

**Last Updated:** December 3, 2025

## Current Status

### Phase Progress

**✅ Phase 1: Infrastructure Setup** (Complete)

- VPS specifications documented
- Docker compose configuration ready
- Ready for deployment when VPS is provisioned

**✅ Phase 2: Monorepo Setup** (Complete)

- Turborepo initialized with 7 packages
- All package.json files configured with proper dependencies
- ESLint v9 flat config setup
- Husky pre-commit hooks working with lint-staged
- TypeScript configuration complete
- Git repository initialized with 2 commits

**🔄 Phase 3: Directus Schema & Multi-tenancy** (Next)

- Need to design and implement data model
- Core collections: tenants, sites, pages, content_blocks, media
- Configure role-based permissions
- Set up multi-tenant filtering

## Recent Changes (Session History)

### Issues Fixed Today

1. **Critical .gitignore Bug**
   - Fixed .gitignore ignoring all TypeScript source files
   - All source code now properly tracked in Git

2. **Package Configuration**
   - Added complete package.json to all workspace packages
   - Added missing packages/config/package.json
   - Fixed dependency versions and peer dependencies

3. **Dependency Updates**
   - Replaced `nuxt-icon` with `@nuxt/icon` for Nuxt 4 compatibility
   - Added `zod` to resolve peer dependency warnings
   - Added `openai` SDK to ai-services package

4. **Tooling Fixes**
   - Updated Husky hook to v10 format
   - Created ESLint v9 flat config
   - Removed empty apps/api folder
   - All dependencies install cleanly with pnpm

### Git Status

```
Current branch: master
Commits: 2
- df5c03e: Initial commit (75 files)
- 637c841: Fix configuration issues and dependencies
All source files tracked and committed
```

### Package Manager Status

```
Workspace: 8 packages (7 active + root)
Manager: pnpm v10.24.0
Install Status: ✅ Clean (no errors)
Dependencies: 813 packages installed
```

## Active Workspace Packages

| Package                         | Type    | Status   | Dependencies                        |
| ------------------------------- | ------- | -------- | ----------------------------------- |
| `admin-dashboard`               | App     | ✅ Ready | Nuxt 4, Directus SDK, AI SDK, Pinia |
| `client-template`               | App     | ✅ Ready | Nuxt 4, Directus SDK, Tailwind      |
| `@ai-generator/ai-services`     | Package | ✅ Ready | OpenAI, AI SDK, Zod                 |
| `@ai-generator/directus-client` | Package | ✅ Ready | Directus SDK                        |
| `@ai-generator/ui`              | Package | ✅ Ready | Vue 3                               |
| `@ai-generator/utils`           | Package | ✅ Ready | TypeScript                          |
| `@ai-generator/config`          | Package | ✅ Ready | Shared configs                      |

## Known Issues / Technical Debt

### To Address

1. **Packages need implementation**
   - ai-services: Stub files exist, need actual implementation
   - directus-client: Needs schema definitions and client setup
   - ui: Needs actual component implementations
   - utils: Needs utility function implementations

2. **Missing Nuxt configurations**
   - apps/client-template/nuxt.config.ts needs full configuration
   - Both apps need environment variable examples

3. **Directus not yet installed/configured**
   - Need to install Directus instance
   - Need to configure database connection
   - Need to set up initial schema
   - Need to create admin user

4. **Infrastructure not deployed**
   - Docker compose exists but not running
   - PostgreSQL not installed
   - Redis not installed
   - Nginx not configured

### Warnings to Monitor

- OpenAI has unmet peer dependency for zod (minor version mismatch)
- Parcel watcher and esbuild build scripts ignored (normal for pnpm)
- Line ending warnings (LF to CRLF on Windows - cosmetic only)

## Environment Variables Needed

### Admin Dashboard

```env
DIRECTUS_URL=http://localhost:8055
DIRECTUS_ADMIN_TOKEN=
OPENAI_API_KEY=
NUXT_PUBLIC_DIRECTUS_URL=http://localhost:8055
```

### Client Template

```env
DIRECTUS_URL=http://localhost:8055
DIRECTUS_API_TOKEN=
NUXT_PUBLIC_DIRECTUS_URL=http://localhost:8055
```

### Directus

```env
KEY=
SECRET=
DB_CLIENT=pg
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=directus_prod
DB_USER=directus_admin
DB_PASSWORD=
CACHE_ENABLED=true
CACHE_STORE=redis
REDIS_HOST=localhost
REDIS_PORT=6379
PUBLIC_URL=https://admin.yourdomain.com
```

## Next Immediate Tasks

### Priority 1: Directus Setup

1. Review Directus installation options (Docker vs npm)
2. Set up PostgreSQL database
3. Set up Redis instance
4. Initialize Directus with admin user
5. Create .env files from .env.example

### Priority 2: Data Model Implementation

1. Design multi-tenant schema (reference project.md Phase 3)
2. Create TypeScript types in directus-client package
3. Implement Directus collections
4. Configure permissions and roles
5. Test multi-tenant data isolation

### Priority 3: Admin Dashboard Foundation

1. Implement useDirectus composable
2. Implement useAuth composable
3. Create basic layout with navigation
4. Implement dashboard home page
5. Set up routing structure

## Development Environment

- **OS:** Windows (Git Bash/WSL)
- **Node:** v24.11.1
- **pnpm:** v10.24.0
- **Editor:** VS Code (assumed)
- **Working Directory:** D:\Personal Projects\directus

## Important Paths

```
Root: D:\Personal Projects\directus
Apps: apps/admin-dashboard, apps/client-template
Packages: packages/*
Infrastructure: infrastructure/docker
Directus Config: directus/
Documentation: project.md, docs/, .claude/
```

## Commands to Remember

```bash
# Development
pnpm dev                    # Start all apps in dev mode
pnpm turbo dev              # Turbo parallel dev mode

# Building
pnpm build                  # Build all packages and apps
pnpm turbo build --dry-run  # Preview build plan

# Package Management
pnpm install                # Install/update dependencies
pnpm add <pkg> -w           # Add to root workspace
pnpm add <pkg> --filter <app> # Add to specific package

# Git
git status
git add .
git commit -m "message"

# Docker (when ready)
cd infrastructure/docker
docker-compose up -d        # Start services
docker-compose down         # Stop services
docker-compose logs -f      # View logs
```

## Architecture Decisions Log

### Decision 1: Nuxt 4 Icon Module

- **Date:** Dec 3, 2025
- **Decision:** Use `@nuxt/icon` instead of `nuxt-icon`
- **Reason:** Nuxt 4 compatibility, official Nuxt module
- **Impact:** Updated package.json and nuxt.config.ts

### Decision 2: ESLint v9 Flat Config

- **Date:** Dec 3, 2025
- **Decision:** Use ESLint v9 flat config format
- **Reason:** ESLint v9 requires new format, no legacy support
- **Impact:** Created eslint.config.js at root

### Decision 3: Husky v10 Format

- **Date:** Dec 3, 2025
- **Decision:** Update to Husky v10 hook format
- **Reason:** Deprecation warnings, v10 cleaner format
- **Impact:** Removed legacy script lines from .husky/pre-commit

### Decision 4: Zod v4

- **Date:** Dec 3, 2025
- **Decision:** Use Zod v4.1.13
- **Reason:** Latest stable, OpenAI SDK peer dependency
- **Impact:** Added to ai-services and admin-dashboard

## Reference Project Structure from project.md

The complete architecture and file structure is documented in **project.md lines 143-272**.

Key collections design is in **project.md lines 433-476**.

Multi-tenancy configuration is in **project.md lines 482-517**.

## Notes for Future Sessions

- Always reference project.md for architectural decisions
- Multi-tenant isolation is the #1 priority for security
- AI cost optimization is critical (cache, rate limit)
- Target metrics: <2s admin load, >90 Lighthouse, <30s AI generation
- VPS deployment is for Ubuntu 24.04 with 12GB RAM, 6 vCPU
- Timeline: 8 weeks to MVP, currently in Week 2
