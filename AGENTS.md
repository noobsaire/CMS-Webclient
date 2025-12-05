# AGENTS.md

## Project overview
- **What**: AI-powered multi-tenant website generator. Nuxt 4 apps consume Directus CMS content; AI services generate content, layouts, images, and SEO suggestions. Directus provides schema, snapshots, and admin UI. 
- **Architecture**: Turborepo + pnpm monorepo.
  - Apps: `apps/admin-dashboard` (Nuxt SSR admin UI), `apps/client-template` (Nuxt site template).
  - Packages: `@ai-generator/ai-services`, `@ai-generator/directus-client`, `@ai-generator/ui`, `@ai-generator/utils`, `@ai-generator/config`.
  - Directus config: `directus/` (schema.yaml, extensions, snapshots).
  - Infrastructure: `infrastructure/docker/` (Directus/Postgres/Redis/Nginx compose).
- **Key tech**: Nuxt 4 + Vue 3, Tailwind, Pinia, Directus SDK, Vercel AI SDK/OpenAI, TypeScript, ESLint/Prettier, Turborepo.

## Setup commands
- Prereqs: Node >= 18, pnpm (repo uses `packageManager: pnpm@10.24.0`), Docker + Docker Compose for Directus stack.
- Install deps (root): `pnpm install`
- Start local infrastructure (Directus/Postgres/Redis):
  - `cd infrastructure/docker`
  - `docker compose up -d`
- Populate Directus schema/data (requires admin token):
  - Ensure `apps/admin-dashboard/.env` has `DIRECTUS_URL` (e.g. http://localhost:8056) and `DIRECTUS_ADMIN_TOKEN`.
  - From repo root: `pnpm setup:schema` then optionally `pnpm setup:test-data`.
- Clean all node_modules and prune: `pnpm clean`

### Environment variables (common)
- Nuxt admin (`apps/admin-dashboard/.env`):
  - `DIRECTUS_URL` (Directus base URL)
  - `DIRECTUS_ADMIN_TOKEN` (used by schema/test-data scripts)
  - `OPENAI_API_KEY` (for AI services)
  - Public runtime mirrors are exposed via `NUXT_PUBLIC_DIRECTUS_URL` if you prefer Nuxt convention (config also reads runtimeConfig fields directly).
- Nuxt client template: set `NUXT_PUBLIC_DIRECTUS_URL` to point at Directus.
- Directus Docker (compose reads from shell/parent env): `DIRECTUS_KEY`, `DIRECTUS_SECRET`, `DB_DATABASE`, `DB_USER`, `DB_PASSWORD`, `REDIS_PASSWORD`, `DIRECTUS_PUBLIC_URL` (see `infrastructure/docker/docker-compose.yml`).

## Development workflow
- Run everything in watch mode (Turbo): `pnpm dev`
- Run a single app:
  - Admin dashboard: `pnpm turbo run dev --filter admin-dashboard`
  - Client template: `pnpm turbo run dev --filter client-template`
- Nuxt ports: admin defaults to 3000, client template to 3001 (first free port wins).
- Schema changes: edit `directus/schema.yaml` or update via UI, then export snapshot as needed. Apply programmatically with `pnpm setup:schema`.
- AI service/package work: use per-package scripts with `pnpm --filter <pkg> lint|build`.

## Testing instructions
- Lint all: `pnpm lint` (Turbo fan-out).
- Tests all: `pnpm test` (currently placeholder echo in packages; no formal tests yet). Add Vitest/Jest when adding coverage.
- Per package: `pnpm turbo run lint --filter @ai-generator/ai-services` (swap package name). Build uses `tsc --noEmit` to typecheck packages.
- Pre-commit: lint-staged runs ESLint + Prettier on staged files.

## Code style guidelines
- ESLint config in `eslint.config.js`; main rules: ignores build artifacts, `no-unused-vars`/`no-undef` disabled (rely on TS/Nuxt). Use module syntax.
- Formatting: Prettier 3; lint-staged formats `*.json,css,scss,md` and fixes JS/TS/Vue.
- TypeScript: packages use `tsc --noEmit` for type checks; Nuxt handles types via `nuxt prepare` postinstall.
- Imports/exports: workspace packages export via `index.ts`; prefer named exports. Avoid default unless Nuxt components.
- File layout: keep shared UI in `packages/ui/components`, Directus types in `packages/directus-client/schemas`.

## Build & deployment
- Build everything: `pnpm build` (Turbo). Nuxt outputs to `.output/` per app.
- Targeted builds: `pnpm turbo run build --filter admin-dashboard` or `--filter client-template`; packages run `tsc --noEmit` only.
- Static generation (client): `pnpm turbo run generate --filter client-template` if you enable it.
- Infrastructure: use `infrastructure/docker/docker-compose.yml` to run Directus/Postgres/Redis; optional Nginx service is commented for production enablement.
- Directus prod env: set strong `DIRECTUS_KEY/SECRET`, DB creds, Redis password, and `PUBLIC_URL`. Expose 8055 (compose maps 8056 -> 8055 by default).

## Security considerations
- Never commit `.env` or tokens. Admin dashboard scripts read `apps/admin-dashboard/.env` for Directus admin token—rotate regularly.
- Ensure Docker Redis password is set (`REDIS_PASSWORD`); Nginx SSL certs go under `infrastructure/docker/nginx/ssl/`.
- Multi-tenant: permissions must enforce `tenant_id` filters in Directus roles; review when adjusting schema.

## Monorepo tips
- Workspace filters: use `pnpm --filter <name>` or Turbo `--filter` for scoped tasks.
- Package names: `admin-dashboard`, `client-template`, `@ai-generator/ai-services`, `@ai-generator/directus-client`, `@ai-generator/ui`, `@ai-generator/utils`, `@ai-generator/config`.
- Cached tasks: Turbo caches builds; dev tasks marked `persistent` and not cached.

## Pull request checklist
- Run `pnpm lint` (and `pnpm test` if/when real tests exist).
- Keep schema changes in `directus/schema.yaml` or snapshots; document migrations.
- Update documentation (this file and `docs/DEVELOPMENT.md`) when changing workflows.

## Debugging & troubleshooting
- Turbo missing: run `pnpm install`; or prefix with `pnpm exec turbo ...`.
- Ports busy (3000/3001/8056/5433/6380): stop conflicting services or adjust compose/nuxt ports.
- Directus auth errors: verify `DIRECTUS_ADMIN_TOKEN`; ensure compose containers are up (`docker compose ps`).
- Type errors in packages: run `pnpm turbo run build --filter <pkg>` to surface TS diagnostics.
