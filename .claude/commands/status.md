# Project Status Check

Perform a comprehensive project status check:

1. **Git Status**
   - Current branch and commit count
   - Uncommitted changes
   - Recent commits (last 3)

2. **Dependencies**
   - Run `pnpm install` dry-run to check status
   - Check for outdated packages
   - Verify workspace packages are linked correctly

3. **Build Status**
   - Run `pnpm turbo build --dry-run` to preview build plan
   - Check if any packages have build errors

4. **Environment**
   - Check if .env files exist where needed
   - Verify infrastructure services status (if Docker is running)

5. **Package Health**
   - List all workspace packages and their status
   - Check package.json completeness

Provide a summary with ✅ for working items and ❌ for issues.
