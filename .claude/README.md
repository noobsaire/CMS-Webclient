# AI-Powered Website Generator - Claude Code Context

## Project Overview

This is a **Multi-site AI Website Generator Platform** designed for agencies to create and manage multiple client websites with AI-powered content generation, automated design, and centralized management.

**Stack:** Nuxt.js (Vue 3) + Directus CMS + PostgreSQL + Redis + OpenAI

## Project Structure

```
directus/
├── apps/
│   ├── admin-dashboard/      # Main admin interface (Nuxt 4)
│   └── client-template/      # Reusable client site template
├── packages/
│   ├── ai-services/          # AI integration (OpenAI, content generation)
│   ├── directus-client/      # Directus SDK wrapper
│   ├── ui/                   # Shared Vue 3 components
│   ├── utils/                # Shared utilities
│   └── config/               # Shared configs (ESLint, Tailwind, TypeScript)
├── infrastructure/
│   └── docker/               # Docker compose for PostgreSQL, Redis, Nginx
├── directus/                 # Directus configuration and extensions
└── docs/                     # Project documentation
```

## Current Development Phase

**Phase 2: Monorepo Setup** (Week 1-2)

- ✅ Turborepo workspace initialized
- ✅ pnpm workspace configured
- ✅ TypeScript configuration complete
- ✅ ESLint and Prettier configured
- ✅ Git hooks with Husky setup
- ✅ All package.json files created with proper dependencies
- 🔄 Starting package implementations

**Next Phase:** Phase 3 - Directus Schema & Multi-tenancy (Week 2)

## Key Technologies

- **Monorepo:** Turborepo + pnpm workspaces
- **Frontend:** Nuxt 4 (Vue 3 Composition API) + TypeScript
- **Backend:** Directus (self-hosted)
- **AI:** OpenAI API (GPT-4, DALL-E 3) via Vercel AI SDK
- **Database:** PostgreSQL 16
- **Cache:** Redis 7.x
- **Styling:** Tailwind CSS
- **State Management:** Pinia
- **Server:** Node.js with Nuxt server routes

## Critical Architectural Decisions

### Multi-tenancy Strategy

- Single Directus instance with role-based permissions
- `tenant_id` field on all collections for data isolation
- Permission filters for automatic tenant scoping
- Admin dashboard with elevated permissions
- Client sites with read-only, tenant-scoped tokens

### AI Integration Approach

- Server-side API routes for secure AI calls
- Aggressive caching via Redis for cost optimization
- Rate limiting (50 requests/hour per tenant)
- Semantic caching for similar prompts
- Content stored in Directus for reuse

### Rendering Strategy

- Admin dashboard: SSR (Server-Side Rendering)
- Client sites: Hybrid (ISR + Static pre-rendering)
- Route-based rendering rules for granular control
- Static pre-rendering for generated content (zero runtime cost)

## Development Commands

```bash
# Install dependencies
pnpm install

# Run all apps in dev mode
pnpm dev

# Build all packages and apps
pnpm build

# Lint all packages
pnpm lint

# Run tests
pnpm test

# Clean and rebuild
pnpm clean
```

## Important Files to Reference

- **project.md** - Complete project documentation and 8-week plan
- **docs/DEVELOPMENT.md** - Development setup and guidelines
- **infrastructure/docker/docker-compose.yml** - Infrastructure setup
- **turbo.json** - Turborepo task configuration
- **pnpm-workspace.yaml** - Workspace package configuration

## Active Goals

1. Implement Directus schema with multi-tenant data model
2. Build core admin dashboard features
3. Integrate OpenAI for content generation
4. Create reusable client site template
5. Deploy infrastructure on VPS

## VPS Target Specifications

- **OS:** Ubuntu 24.04 LTS
- **RAM:** 12GB
- **CPU:** 6 vCPU
- **Services:** PostgreSQL, Redis, Directus, Nginx
- **Cost Target:** <$50/month infrastructure

## Success Metrics

**Technical:**

- Admin dashboard loads in < 2 seconds
- Client sites achieve Lighthouse score > 90
- AI generation completes in < 30 seconds
- Support 50+ client sites on single VPS
- Zero data leaks between tenants

**Business:**

- Time to create new site: < 30 minutes
- AI cost per site generation: < $5
- Developer onboarding: < 1 week

## Current Status

- Repository initialized with proper Git tracking
- All packages have correct dependencies
- Turborepo build pipeline configured
- Husky pre-commit hooks working
- Ready for feature implementation

## Reference Documents

All project planning and architecture details are in **project.md** at the root of this repository.
