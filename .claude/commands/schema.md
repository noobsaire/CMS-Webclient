# Directus Schema Design Helper

Help design or review the Directus schema for multi-tenant architecture:

1. **Review Project Requirements**
   - Read project.md Phase 3 (lines 431-523) for data model requirements
   - Review multi-tenancy strategy

2. **Core Collections Needed**
   - tenants (Client organizations)
   - sites (Individual websites)
   - pages (Website pages)
   - content_blocks (Reusable content sections)
   - media (Images and files with tenant_id)

3. **For Each Collection, Provide:**
   - Field definitions with types
   - Relationships to other collections
   - Required indexes
   - Permission rules with filters
   - TypeScript interface

4. **Critical Requirements:**
   - EVERY collection must have tenant_id field
   - Define permission filters to prevent data leakage
   - Set up role-based access (Super Admin, Agency Admin, Client User, Public API)

Output the schema design as TypeScript interfaces and Directus collection configs.
