import { readItems, createItem, updateItem, deleteItem } from "@directus/sdk";
import type { ContentBlock } from "@ai-generator/directus-client";

/**
 * useContentBlocks Composable
 * Manages reusable content blocks with multi-tenant isolation
 */
export const useContentBlocks = () => {
  const directus = useDirectus();
  const { currentTenant } = useAuth();

  // State
  const blocks = ref<ContentBlock[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  /**
   * Fetch content blocks for current tenant
   */
  const fetchBlocks = async () => {
    loading.value = true;
    error.value = null;

    const filterTenantId = currentTenant.value;

    if (!filterTenantId) {
      error.value = "No tenant selected";
      loading.value = false;
      return [];
    }

    try {
      const items = await directus.request(
        readItems("content_blocks", {
          filter: {
            tenant_id: {
              _eq: filterTenantId,
            },
          },
          fields: ["*", "tenant.*"],
          sort: ["-created_at"],
        }),
      );

      blocks.value = items as ContentBlock[];
      return items;
    } catch (err: any) {
      error.value = err.message || "Failed to fetch content blocks";
      console.error("Error fetching content blocks:", err);
      return [];
    } finally {
      loading.value = false;
    }
  };

  /**
   * Get a single content block by ID
   * Verifies tenant ownership
   */
  const getBlock = async (id: string) => {
    try {
      const items = await directus.request(
        readItems("content_blocks", {
          filter: {
            id: {
              _eq: id,
            },
            tenant_id: {
              _eq: currentTenant.value || "",
            },
          },
          fields: ["*", "tenant.*"],
          limit: 1,
        }),
      );

      return items[0] as ContentBlock | undefined;
    } catch (err: any) {
      console.error("Error fetching content block:", err);
      return undefined;
    }
  };

  /**
   * Create a new content block
   * Automatically sets tenant_id to current tenant
   */
  const createBlock = async (data: Partial<ContentBlock>) => {
    loading.value = true;
    error.value = null;

    if (!currentTenant.value) {
      error.value = "No tenant selected";
      loading.value = false;
      return null;
    }

    try {
      // Force tenant_id to current tenant for security
      const blockData = {
        ...data,
        tenant_id: currentTenant.value,
        ai_generated: data.ai_generated ?? false,
      };

      const newBlock = await directus.request(
        createItem("content_blocks", blockData),
      );

      await fetchBlocks(); // Refresh list
      return newBlock as ContentBlock;
    } catch (err: any) {
      error.value = err.message || "Failed to create content block";
      console.error("Error creating content block:", err);
      return null;
    } finally {
      loading.value = false;
    }
  };

  /**
   * Delete a content block
   * Verifies tenant ownership before deletion
   */
  const deleteBlock = async (id: string) => {
    loading.value = true;
    error.value = null;

    try {
      // Verify block belongs to current tenant
      const existingBlock = await getBlock(id);
      if (!existingBlock) {
        error.value = "Content block not found or access denied";
        loading.value = false;
        return false;
      }

      await directus.request(deleteItem("content_blocks", id));
      await fetchBlocks(); // Refresh list
      return true;
    } catch (err: any) {
      error.value = err.message || "Failed to delete content block";
      console.error("Error deleting content block:", err);
      return false;
    } finally {
      loading.value = false;
    }
  };

  return {
    blocks,
    loading,
    error,
    fetchBlocks,
    getBlock,
    createBlock,
    deleteBlock,
  };
};
