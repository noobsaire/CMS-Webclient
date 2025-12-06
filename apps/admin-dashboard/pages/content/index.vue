<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-2xl font-semibold text-gray-900">Content Management</h2>
        <p class="text-gray-500 mt-1">Create and manage pages for your sites</p>
      </div>
      <button
        @click="showCreateModal = true"
        class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
      >
        <Icon name="material-symbols:add" class="w-5 h-5" />
        New Page
      </button>
    </div>

    <!-- Site Selector -->
    <div class="bg-white rounded-lg border border-gray-200 p-4">
      <label class="block text-sm font-medium text-gray-700 mb-2"
        >Select Site</label
      >
      <select
        v-model="selectedSiteId"
        class="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-lg"
        @change="loadPages"
      >
        <option value="">All Sites</option>
        <option v-for="site in sites" :key="site.id" :value="site.id">
          {{ site.name }}
        </option>
      </select>
    </div>

    <!-- Pages List -->
    <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
            >
              Title
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
            >
              Slug
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
            >
              Site
            </th>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
            >
              Status
            </th>
            <th
              class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="page in pages" :key="page.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 text-sm font-medium text-gray-900">
              {{ page.title }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-500">{{ page.slug }}</td>
            <td class="px-6 py-4 text-sm text-gray-500">
              {{ getSiteName(page.site_id) }}
            </td>
            <td class="px-6 py-4">
              <span
                class="px-2 py-1 text-xs font-medium rounded-full"
                :class="
                  page.status === 'published'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                "
              >
                {{ page.status }}
              </span>
            </td>
            <td class="px-6 py-4 text-right text-sm space-x-3">
              <NuxtLink
                :to="`/content/${page.id}/edit`"
                class="text-blue-600 hover:text-blue-900"
              >
                Edit
              </NuxtLink>
              <button
                @click="deletePage(page.id)"
                class="text-red-600 hover:text-red-900"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="pages.length === 0" class="p-8 text-center text-gray-500">
        No pages found. Create your first page to get started.
      </div>
    </div>

    <!-- Create/Edit Page Modal -->
    <div
      v-if="showCreateModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeModal"
    >
      <div
        class="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div class="p-6 border-b border-gray-200">
          <h3 class="text-xl font-semibold text-gray-900">Create New Page</h3>
        </div>

        <div class="p-6 space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Title</label
            >
            <input
              v-model="pageForm.title"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="Page title"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Slug</label
            >
            <input
              v-model="pageForm.slug"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="page-slug"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Site</label
            >
            <select
              v-model="pageForm.site_id"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="">Select a site</option>
              <option v-for="site in sites" :key="site.id" :value="site.id">
                {{ site.name }}
              </option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >SEO Title</label
            >
            <input
              v-model="pageForm.seo_title"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg"
              placeholder="SEO optimized title"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >SEO Description</label
            >
            <textarea
              v-model="pageForm.seo_description"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg"
              rows="3"
              placeholder="SEO meta description"
            ></textarea>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Status</label
            >
            <select
              v-model="pageForm.status"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>
        </div>

        <div class="p-6 border-t border-gray-200 flex justify-end gap-3">
          <button
            @click="closeModal"
            class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            @click="savePage"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Create & Edit Content
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { sites, fetchSites } = useSites();
const { currentTenant } = useAuth();

interface Page {
  id: string;
  title: string;
  slug: string;
  site_id: string;
  tenant_id: string;
  status: "draft" | "published";
  seo_title?: string;
  seo_description?: string;
  content?: any;
}

const pages = ref<Page[]>([]);
const selectedSiteId = ref("");
const showCreateModal = ref(false);

const pageForm = reactive({
  title: "",
  slug: "",
  site_id: "",
  seo_title: "",
  seo_description: "",
  status: "draft" as "draft" | "published",
});

const loadPages = async () => {
  // Mock data for now - will be replaced with actual Directus call
  pages.value = [
    {
      id: "1",
      title: "Home",
      slug: "/",
      site_id: sites.value[0]?.id || "",
      tenant_id: currentTenant.value || "",
      status: "published",
      seo_title: "Welcome Home",
      seo_description: "Home page description",
    },
  ];
};

const getSiteName = (siteId: string) => {
  return sites.value.find((s) => s.id === siteId)?.name || "Unknown";
};

const deletePage = async (pageId: string) => {
  if (!confirm("Delete this page?")) return;
  pages.value = pages.value.filter((p) => p.id !== pageId);
};

const closeModal = () => {
  showCreateModal.value = false;
  Object.assign(pageForm, {
    title: "",
    slug: "",
    site_id: "",
    seo_title: "",
    seo_description: "",
    status: "draft",
  });
};

const savePage = async () => {
  // Create new page
  const newPage: Page = {
    id: Date.now().toString(),
    ...pageForm,
    tenant_id: currentTenant.value || "",
  };
  pages.value.push(newPage);

  // Redirect to edit page with builder
  await navigateTo(`/content/${newPage.id}/edit`);
  closeModal();
};

onMounted(async () => {
  await fetchSites();
  await loadPages();
});
</script>
