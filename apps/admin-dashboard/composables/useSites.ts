import { readItems, createItem, updateItem, deleteItem } from '@directus/sdk';
import type { Site } from '@ai-generator/directus-client';

/**
 * useSites Composable
 * Manages site data and operations
 */
export const useSites = () => {
  const directus = useDirectus();
  const { currentTenant } = useAuth();

  // State
  const sites = ref<Site[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  /**
   * Fetch sites for current tenant
   */
  const fetchSites = async (tenantId?: string) => {
    loading.value = true;
    error.value = null;

    const filterTenantId = tenantId || currentTenant.value;

    if (!filterTenantId) {
      error.value = 'No tenant selected';
      loading.value = false;
      return [];
    }

    try {
      const items = await directus.request(
        readItems('sites', {
          filter: {
            tenant_id: {
              _eq: filterTenantId,
            },
          },
          fields: ['*', 'tenant.*'],
          sort: ['-created_at'],
        }),
      );

      sites.value = items as Site[];
      return items;
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch sites';
      console.error('Error fetching sites:', err);
      return [];
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get a single site by ID
   */
  const getSite = async (id: string) => {
    try {
      const items = await directus.request(
        readItems('sites', {
          filter: {
            id: {
              _eq: id,
            },
          },
          fields: ['*', 'tenant.*'],
          limit: 1,
        }),
      );

      return items[0] as Site | undefined;
    } catch (err: any) {
      console.error('Error fetching site:', err);
      return undefined;
    }
  };

  /**
   * Create a new site
   */
  const createSite = async (data: Partial<Site>) => {
    loading.value = true;
    error.value = null;

    try {
      // Ensure tenant_id is set
      if (!data.tenant_id && currentTenant.value) {
        data.tenant_id = currentTenant.value;
      }

      const site = await directus.request(createItem('sites', data));

      await fetchSites(); // Refresh list
      return site as Site;
    } catch (err: any) {
      error.value = err.message || 'Failed to create site';
      console.error('Error creating site:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Update a site
   */
  const updateSite = async (id: string, data: Partial<Site>) => {
    loading.value = true;
    error.value = null;

    try {
      const site = await directus.request(updateItem('sites', id, data));

      await fetchSites(); // Refresh list
      return site as Site;
    } catch (err: any) {
      error.value = err.message || 'Failed to update site';
      console.error('Error updating site:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Delete a site
   */
  const deleteSite = async (id: string) => {
    loading.value = true;
    error.value = null;

    try {
      await directus.request(deleteItem('sites', id));
      await fetchSites(); // Refresh list
      return true;
    } catch (err: any) {
      error.value = err.message || 'Failed to delete site';
      console.error('Error deleting site:', err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    // State
    sites,
    loading,
    error,

    // Methods
    fetchSites,
    getSite,
    createSite,
    updateSite,
    deleteSite,
  };
};
