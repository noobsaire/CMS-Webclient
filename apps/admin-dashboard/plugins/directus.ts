import { createDirectus, rest, authentication } from '@directus/sdk';
import type { Schema } from '@ai-generator/directus-client';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const directusUrl = config.public.directusUrl as string || 'http://localhost:8055';

  const directus = createDirectus<Schema>(directusUrl)
    .with(rest())
    .with(authentication('json'));

  return {
    provide: {
      directus
    }
  };
});
