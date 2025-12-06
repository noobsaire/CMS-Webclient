---
applyTo: "**"
---

# Claude Code Instructions for AI Website Generator Project

## Context Awareness

**ALWAYS refer to project.md** for detailed planning, architecture decisions, and implementation guidelines. This file contains the complete 8-week project plan with specific technical requirements.
Always read context in .claude folder and update if outdated/necessary

Refer to Directus Documentation if unsure https://directus.io/docs/

## Project-Specific Guidelines

### 1. Multi-tenancy is Critical

**EVERY collection you create must include:**

- `tenant_id` field (UUID, required)
- Proper permission filters to prevent data leakage
- Relationships that respect tenant boundaries

**Example Directus collection:**

```typescript
{
  id: uuid,
  tenant_id: uuid,  // ALWAYS include this
  // ... other fields
}
```

### 2. TypeScript Best Practices

- Use Composition API with `<script setup lang="ts">`
- Define proper types for all Directus collections
- Use workspace package imports: `@ai-generator/*`
- Never use `any` type - always define proper interfaces

**Example:**

```typescript
import type { Site, Page } from "@ai-generator/directus-client";
```

### 3. AI Integration Standards

- **ALWAYS** call AI services from server-side API routes
- **NEVER** expose OpenAI API key to client
- Implement caching for all AI requests
- Add rate limiting to prevent cost overruns
- Provide cost estimates before generation

**Server Route Pattern:**

```typescript
// server/api/ai/generate-content.post.ts
import { openai } from "@ai-generator/ai-services";

export default defineEventHandler(async (event) => {
  // 1. Validate tenant and rate limit
  // 2. Check cache
  // 3. Call OpenAI
  // 4. Store result in Directus
  // 5. Return to client
});
```

### 4. Monorepo Package Organization

**When creating new features:**

1. **Shared logic** → `packages/utils` or `packages/ai-services`
2. **Directus types/schemas** → `packages/directus-client`
3. **UI components** → `packages/ui`
4. **App-specific code** → `apps/admin-dashboard` or `apps/client-template`

### 5. Directus Schema Updates

When modifying Directus schema:

1. Update type definitions in `packages/directus-client/types.ts`
2. Update schema files in `packages/directus-client/schemas/`
3. Export snapshot to `directus/schema.yaml`
4. Document changes in commit message

### 6. Security Requirements

**NEVER commit:**

- API keys or secrets
- .env files (only .env.example)
- Database credentials
- User tokens

**ALWAYS:**

- Validate user input on server
- Use parameterized queries
- Implement proper CORS
- Add authentication checks
- Log security events

### 7. Performance Considerations

**For admin dashboard:**

- Lazy load heavy components
- Use Pinia for state management
- Cache Directus queries
- Implement pagination for lists

**For client sites:**

- Pre-render static pages
- Use ISR for dynamic content
- Optimize images with Nuxt Image
- Minimize JavaScript bundle

### 8. Testing Requirements

Before marking any feature complete:

1. **Multi-tenant isolation** - Test data access across tenants
2. **Error handling** - Test API failures gracefully
3. **Rate limiting** - Verify limits work correctly
4. **Performance** - Check page load times
5. **Security** - Test authentication and authorization

### 9. Commit Message Standards

Follow the pattern established in initial commits:

```
<type>: <subject>

<body with details>

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude <noreply@anthropic.com>
```

**Types:** feat, fix, docs, refactor, test, chore

### 10. Cost Optimization

**AI Usage:**

- Cache aggressively (1 hour for similar prompts)
- Rate limit per tenant (50 req/hour default)
- Provide cost estimates before generation
- Track and log all AI API calls
- Use cheaper models where appropriate (GPT-3.5 for simple tasks)

**Infrastructure:**

- Optimize database queries (add indexes)
- Use Redis for session and cache
- Compress static assets
- Implement CDN for images (future)

## Common Tasks

### Adding a New Directus Collection

1. Read `project.md` Phase 3 for data model reference
2. Create schema in `packages/directus-client/schemas/<name>.ts`
3. Update `packages/directus-client/types.ts`
4. Add to `packages/directus-client/index.ts` exports
5. Configure permissions in Directus admin
6. Test multi-tenant isolation

### Adding a New AI Feature

1. Read `project.md` Phase 5 for AI integration patterns
2. Create function in `packages/ai-services/<feature>.ts`
3. Add server API route in `apps/admin-dashboard/server/api/ai/`
4. Implement caching and rate limiting
5. Add cost tracking
6. Create UI component
7. Test with real API calls

### Creating a New Page Component

1. Create in `apps/admin-dashboard/pages/<section>/<page>.vue`
2. Use Composition API with TypeScript
3. Import shared components from `@ai-generator/ui`
4. Add route to navigation if needed
5. Implement loading and error states
6. Test responsiveness

### Adding Shared UI Component

1. Create in `packages/ui/components/<Component>.vue`
2. Export from `packages/ui/components/index.ts`
3. Add to `packages/ui/index.ts`
4. Document props and emits with TypeScript
5. Make it reusable and configurable

## Development Workflow

1. **Always** check current phase in project.md
2. **Reference** architecture decisions in project.md
3. **Follow** established patterns in existing code
4. **Test** multi-tenant isolation for data operations
5. **Optimize** for cost (AI calls are expensive)
6. **Document** significant changes
7. **Commit** frequently with clear messages

## When to Ask for Clarification

- Unclear requirements not in project.md
- Architectural decisions affecting multiple packages
- Security-sensitive implementations
- Breaking changes to existing APIs
- Directus permission configurations
- Production deployment strategies

## Key Principles

1. **Security First** - Multi-tenant data isolation is critical
2. **Cost Conscious** - AI API calls are expensive, cache everything
3. **Performance Matters** - Target metrics in project.md README
4. **Type Safety** - Use TypeScript strictly
5. **Reusability** - Favor shared packages over duplication
6. **Scalability** - Design for 50+ client sites
7. **Maintainability** - Clear code over clever code

## Project Documentation Hierarchy

1. **project.md** - Master plan and architecture (ALWAYS reference first)
2. **docs/DEVELOPMENT.md** - Development setup and conventions
3. **.claude/README.md** - Project context and current state
4. **This file** - Claude-specific working instructions

## Quick Reference Links

- [Nuxt 4 Docs](https://nuxt.com/docs)
- [Directus Docs](https://docs.directus.io)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Turborepo Docs](https://turbo.build/repo/docs)
- [Pinia State Management](https://pinia.vuejs.org)

---

**Remember:** This project is about building a production-ready, multi-tenant SaaS platform. Every decision should consider security, scalability, and cost.
