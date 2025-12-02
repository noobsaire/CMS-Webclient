# Create Shared UI Component

Create a new reusable Vue 3 component in the shared UI package:

1. **Component Design**
   - Component name and purpose
   - Props interface (with TypeScript)
   - Events emitted
   - Slots available
   - Example usage

2. **Implementation**
   - Create component file in `packages/ui/components/<ComponentName>.vue`
   - Use Composition API with `<script setup lang="ts">`
   - Use Tailwind CSS for styling
   - Make it fully typed with TypeScript
   - Include proper documentation

3. **Export Configuration**
   - Add to `packages/ui/components/index.ts`
   - Ensure it's exported from `packages/ui/index.ts`

4. **Component Template**

   ```vue
   <script setup lang="ts">
   interface Props {
     // Define props with types
   }

   const props = defineProps<Props>();
   const emit = defineEmits<{
     // Define events with payloads
   }>();
   </script>

   <template>
     <!-- Component template -->
   </template>
   ```

5. **Usage Example**
   Show how to import and use the component in both:
   - admin-dashboard
   - client-template

Make the component reusable, accessible, and well-documented.
