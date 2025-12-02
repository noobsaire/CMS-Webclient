import { readItems } from '@directus/sdk';
import type { Tenant } from '@ai-generator/directus-client';

export const useTenants = () => {
  const directus = useDirectus();
  
  const fetchTenants = async () => {
    try {
      // @ts-ignore - Directus SDK typing can be tricky with generic clients
      const response = await directus.request(readItems('tenants'));
      return response as Tenant[];
    } catch (error) {
      console.error('Error fetching tenants:', error);
      return [];
    }
  };

  return {
    fetchTenants
  };
};
