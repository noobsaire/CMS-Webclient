import { createDirectus, rest, staticToken } from '@directus/sdk';
import type { DirectusSchema } from '@ai-generator/directus-client';

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const directusUrl = config.public.directusUrl as string;
  const adminToken = config.directusAdminToken as string;

  // Initialize Directus client with static token authentication
  const directus = createDirectus<DirectusSchema>(directusUrl)
    .with(rest())
    .with(staticToken(adminToken));

  return {
    provide: {
      directus,
    },
  };
});
