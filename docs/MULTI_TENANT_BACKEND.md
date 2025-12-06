# Multi-Tenant Backend Integration Guide

This guide explains how the admin dashboard connects to Directus and how multi-tenant data isolation is implemented and tested.

## Architecture Overview

### Data Flow

```
┌─────────────────────┐
│   Admin Dashboard   │
│   (Nuxt 4 SSR)      │
└──────────┬──────────┘
           │
           │ Composables (usePages, useSites, etc.)
           ▼
┌─────────────────────┐
│  Directus Client    │
│  (@directus/sdk)    │
└──────────┬──────────┘
           │
           │ REST API
           ▼
┌─────────────────────┐
│   Directus CMS      │
│   (Docker: 8056)    │
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   PostgreSQL DB     │
└─────────────────────┘
```

### Multi-Tenant Security Model

**Defense in Depth:**

1. **Client-Side Filtering** (composables) - Add `tenant_id` filters to all queries
2. **Server-Side Validation** - API routes verify tenant ownership
3. **Database Constraints** - Foreign keys ensure referential integrity
4. **Directus Permissions** (future) - Role-based access control

## Composables Reference

### Core Authentication: `useAuth()`

```typescript
const { currentTenant, isAuthenticated } = useAuth();
// currentTenant.value: UUID of active tenant
// isAuthenticated.value: boolean auth status
```

### Tenant Management: `useTenants()`

```typescript
const { tenants, loading, error, fetchTenants, createTenant } = useTenants();

// Fetch all tenants
await fetchTenants();

// Create new tenant
const newTenant = await createTenant({
  name: "Acme Corp",
  slug: "acme-corp",
  email: "admin@acme.com",
  status: "active",
});
```

### Site Management: `useSites()`

```typescript
const { sites, fetchSites, createSite, updateSite, deleteSite } = useSites();

// Fetch sites for current tenant
await fetchSites();

// Create site (tenant_id auto-set)
const site = await createSite({
  name: "Marketing Site",
  slug: "marketing",
  domain: "marketing.acme.com",
  status: "draft",
  config: {
    theme: "modern",
    primaryColor: "#3b82f6",
  },
});

// Update site (tenant verification built-in)
await updateSite(siteId, { status: "deployed" });

// Delete site (tenant verification built-in)
await deleteSite(siteId);
```

### Page Management: `usePages()`

```typescript
const { pages, fetchPages, getPage, createPage, updatePage, deletePage } =
  usePages();

// Fetch pages for current tenant (optionally filter by site)
await fetchPages(siteId);

// Get single page (verifies tenant ownership)
const page = await getPage(pageId);

// Create page (tenant_id auto-set)
const newPage = await createPage({
  site_id: siteId,
  title: "About Us",
  slug: "about",
  path: "/about",
  status: "draft",
  content: {},
  seo: {
    title: "About Us - Acme Corp",
    description: "Learn more about Acme Corp",
  },
});

// Update page (verifies tenant ownership)
await updatePage(pageId, { status: "published" });

// Delete page (verifies tenant ownership)
await deletePage(pageId);
```

### Content Blocks: `useContentBlocks()`

```typescript
const { blocks, fetchBlocks, createBlock, deleteBlock } = useContentBlocks();

// Fetch reusable content blocks
await fetchBlocks();

// Create block
const block = await createBlock({
  name: "Hero Section",
  type: "hero",
  content: {
    title: "Welcome",
    subtitle: "To our website",
  },
  ai_generated: false,
});
```

## Multi-Tenant Isolation Mechanisms

### 1. Client-Side Filtering (First Line of Defense)

All composables automatically filter by `tenant_id`:

```typescript
// Example from useSites
const items = await directus.request(
  readItems("sites", {
    filter: {
      tenant_id: {
        _eq: currentTenant.value, // ← Automatic tenant filtering
      },
    },
  }),
);
```

### 2. Tenant Ownership Verification

Before updates/deletes, composables verify the resource belongs to the current tenant:

```typescript
// Example from updatePage
const existingPage = await getPage(id); // ← Checks tenant_id matches
if (!existingPage) {
  error.value = "Page not found or access denied";
  return null;
}
```

### 3. Forced Tenant Assignment

When creating resources, `tenant_id` is forcibly set:

```typescript
// Example from createPage
const pageData = {
  ...data,
  tenant_id: currentTenant.value, // ← Override any user input
};
```

### 4. Database Foreign Keys

Schema enforces referential integrity:

```yaml
# directus/schema.yaml
fields:
  - field: tenant_id
    type: uuid
    schema:
      foreign_key_table: tenants
      foreign_key_column: id
      on_delete: CASCADE # ← Delete cascade
```

## Testing Multi-Tenant Isolation

### Automated Test Suite

Run the automated test script:

```bash
# Ensure Directus is running
cd infrastructure/docker
docker compose up -d

# Set environment variables
export DIRECTUS_URL=http://localhost:8056
export DIRECTUS_ADMIN_TOKEN=your-admin-token

# Run tests from project root
pnpm test:multi-tenant
```

### What the Test Validates

1. ✅ **Tenant Creation** - Can create multiple tenants
2. ✅ **Data Ownership** - Sites/pages belong to correct tenant
3. ✅ **Query Filtering** - Tenants only see their own data
4. ✅ **Cross-Tenant Access** - Cannot query other tenants' data
5. ✅ **Foreign Key Constraints** - Cannot create resources with invalid tenant_id
6. ✅ **Cascade Deletes** - Deleting tenant removes all related data

### Manual Testing Checklist

#### Prerequisites

- [ ] Directus running (`docker compose up -d`)
- [ ] Admin dashboard running (`pnpm dev --filter admin-dashboard`)
- [ ] `.env` configured with `DIRECTUS_URL` and `DIRECTUS_ADMIN_TOKEN`

#### Test Steps

1. **Create Test Tenants**

   ```bash
   # Use Directus admin UI or API
   # Create: "Tenant A" and "Tenant B"
   ```

2. **Switch Tenant Context**

   ```typescript
   // In browser console or component
   const { setCurrentTenant } = useAuth();
   setCurrentTenant("tenant-a-uuid");
   ```

3. **Create Sites**

   ```typescript
   const { createSite } = useSites();
   await createSite({ name: 'Site A', slug: 'site-a', ... });
   // Site should be associated with Tenant A
   ```

4. **Verify Isolation**

   ```typescript
   setCurrentTenant("tenant-b-uuid");
   const { fetchSites } = useSites();
   await fetchSites();
   // Should return empty array (Site A belongs to Tenant A)
   ```

5. **Test Cross-Tenant Access Prevention**
   ```typescript
   // While logged in as Tenant B
   const { updateSite } = useSites();
   await updateSite("site-a-id", { name: "Hacked!" });
   // Should fail with "Site not found or access denied"
   ```

## Environment Setup

### Admin Dashboard `.env`

```env
# apps/admin-dashboard/.env

# Directus connection
DIRECTUS_URL=http://localhost:8056
DIRECTUS_ADMIN_TOKEN=your-admin-token-here

# AI services (for content generation)
OPENAI_API_KEY=sk-...

# Optional: Nuxt public runtime config
NUXT_PUBLIC_DIRECTUS_URL=http://localhost:8056
```

### Directus Docker Environment

```env
# infrastructure/docker/.env (or shell environment)

DIRECTUS_KEY=replace-with-random-key
DIRECTUS_SECRET=replace-with-random-secret
DIRECTUS_PUBLIC_URL=http://localhost:8056

DB_DATABASE=directus
DB_USER=directus
DB_PASSWORD=secure-password

REDIS_PASSWORD=secure-redis-password
```

## Common Issues & Troubleshooting

### "No tenant selected" Error

**Cause:** `currentTenant` is not set in `useAuth()`

**Solution:**

```typescript
const { setCurrentTenant } = useAuth();
setCurrentTenant("your-tenant-uuid");
```

### "Failed to fetch [collection]" Error

**Causes:**

1. Directus not running
2. Invalid admin token
3. Collections not created

**Solutions:**

```bash
# 1. Start Directus
cd infrastructure/docker && docker compose up -d

# 2. Verify token in .env
cat apps/admin-dashboard/.env

# 3. Create schema
pnpm setup:schema
```

### Foreign Key Constraint Errors

**Cause:** Trying to create resource with invalid `tenant_id`

**Solution:** Ensure tenant exists before creating sites/pages:

```typescript
const { createTenant } = useTenants();
const tenant = await createTenant({ ... });

const { createSite } = useSites();
// tenant_id auto-set from currentTenant
await createSite({ ... });
```

### Data Appears Across Tenants

**Cause:** Tenant filtering not applied or wrong tenant context

**Check:**

1. Verify `currentTenant` value
2. Check composable includes `tenant_id` filter
3. Review database records directly:
   ```sql
   SELECT id, name, tenant_id FROM sites;
   ```

## Future Enhancements

### Directus Role-Based Permissions

Currently, all API calls use admin token. In production:

1. **Create Directus Roles:**
   - `tenant_admin` - Full access to tenant's data
   - `tenant_editor` - Edit content, no settings
   - `tenant_viewer` - Read-only access

2. **Set Permission Filters:**

   ```json
   {
     "collection": "sites",
     "permissions": {
       "read": {
         "tenant_id": {
           "_eq": "$CURRENT_USER.tenant_id"
         }
       }
     }
   }
   ```

3. **User Authentication:**
   - Replace static token with user login
   - Store user's `tenant_id` in Directus `directus_users` table
   - Automatically filter based on authenticated user

### Audit Logging

Track all data access:

```typescript
// Log tenant operations
await directus.request(
  createItem("audit_log", {
    tenant_id: currentTenant.value,
    user_id: currentUser.value,
    action: "delete_site",
    resource_id: siteId,
    timestamp: new Date(),
  }),
);
```

## API Reference

### Directus Collections

| Collection       | Purpose             | Tenant Field | Key Relationships          |
| ---------------- | ------------------- | ------------ | -------------------------- |
| `tenants`        | Root tenant records | N/A          | -                          |
| `sites`          | Client websites     | `tenant_id`  | m2o → tenants              |
| `pages`          | Site pages          | `tenant_id`  | m2o → sites, m2o → tenants |
| `content_blocks` | Reusable content    | `tenant_id`  | m2o → tenants              |

### Tenant Status Values

- `active` - Fully operational
- `inactive` - Temporarily disabled
- `suspended` - Billing/compliance issue

### Site Status Values

- `draft` - Initial creation
- `building` - AI generation in progress
- `deployed` - Live on domain
- `failed` - Build/deployment error

### Page Status Values

- `draft` - Work in progress
- `published` - Live on site

## Best Practices

1. **Always Set Tenant Context**

   ```typescript
   // Set once on login/mount
   const { setCurrentTenant } = useAuth();
   setCurrentTenant(tenantId);
   ```

2. **Handle Loading States**

   ```vue
   <template>
     <div v-if="loading">Loading...</div>
     <div v-else-if="error">{{ error }}</div>
     <div v-else>{{ sites }}</div>
   </template>
   ```

3. **Verify Tenant Before Critical Actions**

   ```typescript
   if (!currentTenant.value) {
     console.error("No tenant selected");
     return;
   }
   await deleteSite(id);
   ```

4. **Use TypeScript Types**

   ```typescript
   import type { Site, Page } from '@ai-generator/directus-client';

   const site: Site = await createSite({ ... });
   ```

5. **Test Isolation Regularly**
   ```bash
   pnpm test:multi-tenant
   ```

## Resources

- [Directus SDK Documentation](https://docs.directus.io/packages/@directus/sdk/)
- [Nuxt 4 Composables](https://nuxt.com/docs/guide/directory-structure/composables)
- [Project Documentation](../project.md)
- [Development Guide](./DEVELOPMENT.md)

---

**Security Note:** This guide documents the current implementation using admin tokens. In production, implement proper role-based access control and user authentication through Directus's built-in permission system.
