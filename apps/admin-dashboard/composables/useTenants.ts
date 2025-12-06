import { readItems, createItem, updateItem, deleteItem } from "@directus/sdk";
import type { Tenant } from "@ai-generator/directus-client";

/**
 * Generate a simple UUID v4
 */
function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * useTenants Composable
 * Manages tenant data and operations
 */
export const useTenants = () => {
  const directus = useDirectus();

  // State
  const tenants = ref<Tenant[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  /**
   * Fetch all tenants
   */
  const fetchTenants = async () => {
    loading.value = true;
    error.value = null;

    try {
      const items = await directus.request(
        readItems("tenants", {
          fields: ["*"],
          sort: ["created_at"],
        }),
      );

      tenants.value = items as Tenant[];
      return items;
    } catch (err: any) {
      error.value = err.message || "Failed to fetch tenants";
      console.error("Error fetching tenants:", err);
      return [];
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get a single tenant by ID
   */
  const getTenant = async (id: string) => {
    try {
      const items = await directus.request(
        readItems("tenants", {
          filter: {
            id: {
              _eq: id,
            },
          },
          fields: ["*"],
          limit: 1,
        }),
      );

      return items[0] as Tenant | undefined;
    } catch (err: any) {
      console.error("Error fetching tenant:", err);
      return undefined;
    }
  };

  /**
   * Create a new tenant
   */
  const createTenant = async (data: Partial<Tenant>) => {
    loading.value = true;
    error.value = null;

    try {
      // Generate UUID for new tenant
      const tenantData = {
        ...data,
        id: generateUUID(),
      };
      const tenant = await directus.request(createItem("tenants", tenantData));

      await fetchTenants(); // Refresh list
      return tenant as Tenant;
    } catch (err: any) {
      error.value = err.message || "Failed to create tenant";
      console.error("Error creating tenant:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Update a tenant
   */
  const updateTenant = async (id: string, data: Partial<Tenant>) => {
    loading.value = true;
    error.value = null;

    try {
      const tenant = await directus.request(updateItem("tenants", id, data));

      await fetchTenants(); // Refresh list
      return tenant as Tenant;
    } catch (err: any) {
      error.value = err.message || "Failed to update tenant";
      console.error("Error updating tenant:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Delete a tenant
   */
  const deleteTenant = async (id: string) => {
    loading.value = true;
    error.value = null;

    try {
      await directus.request(deleteItem("tenants", id));
      await fetchTenants(); // Refresh list
      return true;
    } catch (err: any) {
      error.value = err.message || "Failed to delete tenant";
      console.error("Error deleting tenant:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    // State
    tenants,
    loading,
    error,

    // Methods
    fetchTenants,
    getTenant,
    createTenant,
    updateTenant,
    deleteTenant,
  };
};
