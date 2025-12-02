# Create New AI Feature

Guide me through creating a new AI-powered feature:

1. **Feature Planning**
   - What does this feature do?
   - Which OpenAI model/API to use?
   - Input/output format
   - Cost estimation per request

2. **Implementation Checklist**
   - [ ] Create function in `packages/ai-services/<feature-name>.ts`
   - [ ] Add TypeScript types in `packages/ai-services/types.ts`
   - [ ] Create server API route in `apps/admin-dashboard/server/api/ai/<feature>.post.ts`
   - [ ] Implement Redis caching for responses
   - [ ] Add rate limiting (50 req/hour per tenant)
   - [ ] Add cost tracking/logging
   - [ ] Create UI component in admin dashboard
   - [ ] Add loading and error states
   - [ ] Test with real OpenAI API calls
   - [ ] Update documentation

3. **Code Templates**
   Provide ready-to-use templates for:
   - AI service function with proper error handling
   - Server API route with authentication
   - Redis caching implementation
   - Rate limiting middleware
   - Vue component with proper typing

4. **Testing Guide**
   - How to test the feature
   - Cost implications
   - Edge cases to handle

Reference project.md Phase 5 (lines 626-704) for AI integration patterns.
