import type { DirectusClient } from '@directus/sdk';
import type { DirectusSchema } from '@ai-generator/directus-client';

/**
 * useDirectus Composable
 * Provides type-safe access to the Directus client
 */
export const useDirectus = () => {
  const { $directus } = useNuxtApp();
  return $directus as DirectusClient<DirectusSchema>;
};
