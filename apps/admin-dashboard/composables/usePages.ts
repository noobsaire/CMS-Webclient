import { readItems, createItem, updateItem, deleteItem } from "@directus/sdk";
import type { Page } from "@ai-generator/directus-client";

/**
 * usePages Composable
 * Manages page data and operations with multi-tenant isolation
 */
export const usePages = () => {
  const directus = useDirectus();
  const { currentTenant } = useAuth();

  // State
  const pages = ref<Page[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  /**
   * Fetch pages for current tenant
   * @param siteId - Optional site ID to filter by
   */
  const fetchPages = async (siteId?: string) => {
    loading.value = true;
    error.value = null;

    const filterTenantId = currentTenant.value;

    if (!filterTenantId) {
      error.value = "No tenant selected";
      loading.value = false;
      return [];
    }

    try {
      const filter: any = {
        tenant_id: {
          _eq: filterTenantId,
        },
      };

      // Add site filter if provided
      if (siteId) {
        filter.site_id = {
          _eq: siteId,
        };
      }

      const items = await directus.request(
        readItems("pages", {
          filter,
          fields: ["*", "site.*", "tenant.*"],
          sort: ["-created_at"],
        }),
      );

      pages.value = items as Page[];
      return items;
    } catch (err: any) {
      error.value = err.message || "Failed to fetch pages";
      console.error("Error fetching pages:", err);
      return [];
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get a single page by ID
   * Verifies tenant ownership
   */
  const getPage = async (id: string) => {
    try {
      const items = await directus.request(
        readItems("pages", {
          filter: {
            id: {
              _eq: id,
            },
            tenant_id: {
              _eq: currentTenant.value || "",
            },
          },
          fields: ["*", "site.*", "tenant.*"],
          limit: 1,
        }),
      );

      return items[0] as Page | undefined;
    } catch (err: any) {
      console.error("Error fetching page:", err);
      return undefined;
    }
  };

  /**
   * Create a new page
   * Automatically sets tenant_id to current tenant
   */
  const createPage = async (data: Partial<Page>) => {
    loading.value = true;
    error.value = null;

    if (!currentTenant.value) {
      error.value = "No tenant selected";
      loading.value = false;
      return null;
    }

    try {
      // Force tenant_id to current tenant for security
      const pageData = {
        ...data,
        tenant_id: currentTenant.value,
      };

      const newPage = await directus.request(createItem("pages", pageData));

      await fetchPages(); // Refresh list
      return newPage as Page;
    } catch (err: any) {
      error.value = err.message || "Failed to create page";
      console.error("Error creating page:", err);
      return null;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Update an existing page
   * Verifies tenant ownership before update
   */
  const updatePage = async (id: string, data: Partial<Page>) => {
    loading.value = true;
    error.value = null;

    try {
      // Verify page belongs to current tenant
      const existingPage = await getPage(id);
      if (!existingPage) {
        error.value = "Page not found or access denied";
        loading.value = false;
        return null;
      }

      // Remove tenant_id from update data to prevent changing it
      const { tenant_id, ...updateData } = data;

      const updated = await directus.request(
        updateItem("pages", id, updateData),
      );

      await fetchPages(); // Refresh list
      return updated as Page;
    } catch (err: any) {
      error.value = err.message || "Failed to update page";
      console.error("Error updating page:", err);
      return null;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Delete a page
   * Verifies tenant ownership before deletion
   */
  const deletePage = async (id: string) => {
    loading.value = true;
    error.value = null;

    try {
      // Verify page belongs to current tenant
      const existingPage = await getPage(id);
      if (!existingPage) {
        error.value = "Page not found or access denied";
        loading.value = false;
        return false;
      }

      await directus.request(deleteItem("pages", id));
      await fetchPages(); // Refresh list
      return true;
    } catch (err: any) {
      error.value = err.message || "Failed to delete page";
      console.error("Error deleting page:", err);
      return false;
    } finally {
      loading.value = false;
    }
  };

  return {
    pages,
    loading,
    error,
    fetchPages,
    getPage,
    createPage,
    updatePage,
    deletePage,
  };
};
