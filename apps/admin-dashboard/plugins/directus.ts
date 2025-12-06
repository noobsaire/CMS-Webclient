import { createDirectus, rest, staticToken } from "@directus/sdk";
import type { DirectusSchema } from "@ai-generator/directus-client";

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();
  const directusUrl = config.public.directusUrl as string;

  // For development, we'll use a static token
  // In production, this should use proper authentication
  const adminToken = "Tnnu2P7zvFnyamlXwFQ30ao1JrKXLHFs"; // TODO: Move to proper auth

  if (!directusUrl) {
    console.error("DIRECTUS_URL not configured");
    return {
      provide: {
        directus: null,
      },
    };
  }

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
