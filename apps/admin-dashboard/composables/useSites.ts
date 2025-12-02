import { readItems, createItem, updateItem, deleteItem } from '@directus/sdk';
import type { Site } from '@ai-generator/directus-client';

export const useSites = () => {
  const directus = useDirectus();
  
  const fetchSites = async () => {
    try {
      // @ts-ignore
      const response = await directus.request(readItems('sites'));
      return response as Site[];
    } catch (error) {
      console.error('Error fetching sites:', error);
      return [];
    }
  };

  const createSite = async (site: Partial<Site>) => {
    try {
      // @ts-ignore
      const response = await directus.request(createItem('sites', site));
      return response as Site;
    } catch (error) {
      console.error('Error creating site:', error);
      throw error;
    }
  };

  return {
    fetchSites,
    createSite
  };
};
